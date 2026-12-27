// A non-renewing 30-day pass. Keep disabled until the operator explicitly opts in.
const passAmount=49900
function billingConfig(env){
 const https=/^https:\/\/[^\s@]+$/i
 if(!env.DB||!['test','live'].includes(env.CHECKOUT_MODE)||
    !env.RAZORPAY_KEY_ID?.startsWith('rzp_'+env.CHECKOUT_MODE+'_')||
    !env.RAZORPAY_KEY_SECRET||!env.RAZORPAY_WEBHOOK_SECRET||
    !https.test(env.SITE_ORIGIN||'')||!https.test(env.SUPPORT_URL||'')||
    !https.test(env.POLICY_URL||''))return {enabled:false}
 return {enabled:true,test:env.CHECKOUT_MODE==='test',support:env.SUPPORT_URL,policy:env.POLICY_URL}
}
async function razorRequest(env,path,body){
 const authorization='Basic '+btoa(env.RAZORPAY_KEY_ID+':'+env.RAZORPAY_KEY_SECRET)
 const response=await fetch('https://api.razorpay.com/v1/'+path,{
  method:body?'POST':'GET',redirect:'error',signal:AbortSignal.timeout(8000),
  headers:{Authorization:authorization,'Content-Type':'application/json'},
  body:body?JSON.stringify(body):undefined
 })
 if(!response.ok)throw Error('Payment provider unavailable')
 return response.json()
}
async function newCheckout(req,env,user){
 if(!billingConfig(env).enabled||new URL(req.url).origin!==env.SITE_ORIGIN)return json({error:'Checkout is unavailable on this address.'},503)
 if(premium(user,env))return json({error:'Pro is already active.'},409)
 const now=Date.now(),reference=crypto.randomUUID(),expires=now+45*60000
 const claim=await env.DB.prepare(
  'INSERT INTO access_orders(reference,owner,mode,created,expires) SELECT ?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM access_orders WHERE owner=? AND mode=? AND expires>? AND paid_at IS NULL)'
 ).bind(reference,user.id,env.CHECKOUT_MODE,now,expires,user.id,env.CHECKOUT_MODE,now).run()
 if(!claim.meta.changes){
  const old=await env.DB.prepare('SELECT checkout_url FROM access_orders WHERE owner=? AND mode=? AND paid_at IS NULL AND expires>? ORDER BY created DESC LIMIT 1').bind(user.id,env.CHECKOUT_MODE,now).first()
  return old?.checkout_url?json({url:old.checkout_url}):json({error:'Checkout is being prepared. Try again shortly.'},409)
 }
 try{
  const link=await razorRequest(env,'payment_links',{
   amount:passAmount,currency:'INR',accept_partial:false,reference_id:reference,
   description:'Nokri Lagegi Pro - 30 days, one-time pass',
   expire_by:Math.floor(expires/1000),callback_url:env.SITE_ORIGIN+'/?checkout=return',callback_method:'get',
   notify:{sms:false,email:false},reminder_enable:false
  })
  if(!/^plink_[a-zA-Z0-9]+$/.test(link.id)||!/^https:\/\/(?:rzp\.io|rzp\.to|razorpay\.com|pages\.razorpay\.com)\//.test(link.short_url)||link.reference_id!==reference||link.amount!==passAmount||link.currency!=='INR')throw Error('Unexpected link')
  await env.DB.prepare('UPDATE access_orders SET link_id=?,checkout_url=? WHERE reference=?').bind(link.id,link.short_url,reference).run()
  return json({url:link.short_url})
 }catch{
  await env.DB.prepare('UPDATE access_orders SET expires=? WHERE reference=? AND link_id IS NULL').bind(now+60000,reference).run()
  return json({error:'Unable to create a checkout link. Try again in a minute.'},502)
 }
}
async function confirmAccess(env,link,payment){
 if(!link||!payment||link.status!=='paid'||link.currency!=='INR'||link.amount!==passAmount||link.amount_paid!==passAmount||
    payment.currency!=='INR'||payment.amount!==passAmount||payment.status!=='captured'||payment.captured!==true||
    payment.amount_refunded!==0||!payment.order_id||payment.order_id!==link.order_id||!/^pay_[a-zA-Z0-9]+$/.test(payment.id))return false
 // The provider never chooses the owner. Match a server-created order and grant only once.
 const result=await env.DB.prepare('UPDATE access_orders SET paid_at=?,payment_id=? WHERE reference=? AND link_id=? AND mode=? AND paid_at IS NULL AND reversed=0 AND NOT EXISTS (SELECT 1 FROM reversed_payments WHERE payment_id=?)')
 .bind(Date.now(),payment.id,link.reference_id,link.id,env.CHECKOUT_MODE,payment.id).run()
 return !!result.meta.changes
}
async function paymentStatus(env,user){
 if(!billingConfig(env).enabled)return json({error:'Checkout is not configured.'},503)
 if(premium(user,env))return json({active:true})
 const row=await env.DB.prepare('SELECT link_id FROM access_orders WHERE owner=? AND mode=? AND link_id IS NOT NULL AND paid_at IS NULL AND created>? ORDER BY created DESC LIMIT 1').bind(user.id,env.CHECKOUT_MODE,Date.now()-86400000).first()
 if(!row)return json({active:false})
 // A return URL is only a prompt to check the provider. Never trust callback parameters.
 const link=await razorRequest(env,'payment_links/'+row.link_id)
 if(link.id!==row.link_id||link.status!=='paid')return json({active:false})
 const id=link.payments?.find(p=>p.status==='captured')?.payment_id
 if(!/^pay_[a-zA-Z0-9]+$/.test(id))return json({active:false})
 const payment=await razorRequest(env,'payments/'+id)
 if(payment.id===id)await confirmAccess(env,link,payment)
 return json({active:premium(await withInvite(user,env),env)})
}
async function paymentHook(req,env){
 if(!billingConfig(env).enabled)return json({error:'Disabled'},503)
 const signature=req.headers.get('x-razorpay-signature')
 if(!/^[a-f0-9]{64}$/i.test(signature||''))return json({error:'Invalid signature'},401)
 if(Number(req.headers.get('content-length'))>128000)return json({error:'Too large'},413)
 const raw=await req.arrayBuffer()
 if(raw.byteLength>128000)return json({error:'Too large'},413)
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(env.RAZORPAY_WEBHOOK_SECRET),{name:'HMAC',hash:'SHA-256'},false,['verify'])
 const bytes=Uint8Array.from(signature.match(/../g),v=>parseInt(v,16))
 if(!await crypto.subtle.verify('HMAC',key,bytes,raw))return json({error:'Invalid signature'},401)
 let event
 try{event=JSON.parse(new TextDecoder().decode(raw))}catch{return json({error:'Invalid event'},400)}
 const payload=event?.payload
 if(event?.event==='payment_link.paid')await confirmAccess(env,payload?.payment_link?.entity,payload?.payment?.entity)
 if(event?.event==='refund.processed'){
  const refund=payload?.refund?.entity
  if(refund?.status==='processed'&&/^pay_[a-zA-Z0-9]+$/.test(refund.payment_id)){
   // Revoke on any processed refund, including a refund delivered before capture.
   await env.DB.prepare('INSERT OR IGNORE INTO reversed_payments(payment_id) VALUES(?)').bind(refund.payment_id).run()
   await env.DB.prepare('UPDATE access_orders SET reversed=1 WHERE payment_id=?').bind(refund.payment_id).run()
  }
 }
 return json({ok:true})
}
