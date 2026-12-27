import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {DatabaseSync} from 'node:sqlite'
import {createHmac} from 'node:crypto'
import worker from '../dist/server/index.js'
import {dailyBrief,parseBulletin,readPIBIndex} from '../worker/brief.mjs'

const sql=new DatabaseSync(':memory:')
for(const file of (await readdir('drizzle')).filter(x=>x.endsWith('.sql')).sort())sql.exec(await readFile('drizzle/'+file,'utf8'))
const DB={prepare(query){
 const statement=sql.prepare(query)
 let values=[]
 return {bind(...args){values=args;return this},async first(){return statement.get(...values)||null},async run(){return {meta:{changes:Number(statement.run(...values).changes)}}},async all(){return {results:statement.all(...values)}}}
}}
const origin='https://demo.test'
const paymentConfig={DB,SITE_ORIGIN:origin,CHECKOUT_MODE:'test',RAZORPAY_KEY_ID:'rzp_test_mock',RAZORPAY_KEY_SECRET:'mock-key',RAZORPAY_WEBHOOK_SECRET:'mock-webhook',SUPPORT_URL:origin+'/contact',POLICY_URL:origin+'/policies'}
const post=(path,body={},id='one',env=paymentConfig)=>worker.fetch(new Request(origin+path,{method:'POST',headers:{origin,'content-type':'application/json','oai-authenticated-user-id':id,'oai-authenticated-user-email':id+'@example.org'},body:JSON.stringify(body)}),env)
const account=async (id='one',env=paymentConfig)=>(await worker.fetch(new Request(origin+'/api/account',{headers:{'oai-authenticated-user-id':id,'oai-authenticated-user-email':id+'@example.org'}}),env)).json()
const profile={name:'Example',degree:'MBA',role:'Business Analyst',company:'TCS',minutes:'60',year:'Graduate'}
const realFetch=globalThis.fetch
const now=Date.now()
const orderRoute='/api/billing/checkout'
const health=async env=>worker.fetch(new Request(origin+'/api/health'),env)
assert.equal((await health({DB})).status,200)
assert.equal((await health({})).status,503)
for(const who of ['one','two','three'])assert.equal((await post('/api/account/register',{profile},who)).status,200)
assert.equal((await post(orderRoute,{},'one',{DB})).status,503)
assert.equal((await account('one',{DB})).billing.enabled,false)
assert.equal((await account('one',{...paymentConfig,CHECKOUT_MODE:'live'})).billing.enabled,false)
assert.equal((await post(orderRoute,{},'one',{...paymentConfig,SITE_ORIGIN:'https://other.test'})).status,503)
let calls=0,link,payment
const hook=async(event,valid=true)=>{
 const body=JSON.stringify(event)
 const sig=createHmac('sha256',valid?paymentConfig.RAZORPAY_WEBHOOK_SECRET:'wrong').update(body).digest('hex')
 return worker.fetch(new Request(origin+'/api/billing/webhook',{method:'POST',body,headers:{'x-razorpay-signature':sig}}),paymentConfig)
}
const capture=()=>({event:'payment_link.paid',payload:{payment_link:{entity:link},payment:{entity:payment}}})
const refund=()=>({event:'refund.processed',payload:{refund:{entity:{payment_id:payment.id,status:'processed'}}}})
try{
 globalThis.fetch=async(url,options)=>{
  if(url.endsWith('/payment_links')){
   calls++
   const order=JSON.parse(options.body)
   assert.equal(order.amount,49900)
   assert.equal(order.currency,'INR')
   assert.equal(order.accept_partial,false)
   link={...order,short_url:'https://rzp.io/test'+calls,id:'plink_'+calls,amount_paid:49900,status:'paid',order_id:'order_'+calls,payments:[{payment_id:'pay_'+calls,status:'captured'}]}
   payment={id:'pay_'+calls,amount:49900,currency:'INR',status:'captured',order_id:link.order_id,captured:true,amount_refunded:0}
   return Response.json(link)
  }
  if(url.endsWith('/'+link.id))return Response.json(link)
  if(url.endsWith('/'+payment.id))return Response.json(payment)
  throw Error('unexpected provider call')
 }
 assert.equal((await (await post(orderRoute,{amount:1})).json()).url,'https://rzp.io/test1')
 assert.equal((await (await post(orderRoute)).json()).url,'https://rzp.io/test1')
 assert.equal(calls,1)
 assert.equal((await hook(capture(),false)).status,401)
 assert.equal((await account()).premium,false)
 const invalid=capture()
 invalid.payload.payment.entity={...payment,amount:1}
 await hook(invalid)
 assert.equal((await account()).premium,false)
 assert.equal((await hook(capture())).status,200)
 const first=await account()
 assert(first.premium)
 assert(Math.abs(first.proUntil-now-30*86400000)<30000)
 await hook(capture())
 assert.equal((await account()).proUntil,first.proUntil)
 assert.equal((await account('one',{...paymentConfig,CHECKOUT_MODE:'live'})).premium,false)
 assert.equal((await account('two')).premium,false)
 assert.equal((await post(orderRoute)).status,409)
 await hook(refund())
 assert.equal((await account()).premium,false)
 await hook(capture())
 assert.equal((await account()).premium,false)
 assert.equal((await post(orderRoute,{},'two')).status,200)
 await hook(refund())
 await hook(capture())
 assert.equal((await account('two')).premium,false)
 assert.equal((await post(orderRoute,{},'three')).status,200)
 assert.equal((await (await post('/api/billing/status',{},'three')).json()).active,true)
 console.log('Simulated checkout, owner isolation, mode isolation, signature verification, refunds, replay and status reconciliation passed.')
 const ntaUrl='https://nta.ac.in/Download/Notice/Notice_'+new Date(now).toISOString().slice(0,10).replaceAll('-','')+'120000.pdf'
 const notice=`<li>Entrance examination schedule <a href="${ntaUrl}">Read more</a></li>`
 const release=`<item><title><![CDATA[Science &amp; research]]></title><link>https://pib.gov.in/PressReleasePage.aspx?PRID=12345</link><pubDate>${new Date(now).toUTCString()}</pubDate></item>`
 const index='<li><a href="PressReleaseDetail.aspx?PRID=12345&amp;lang=1">Education review report 2026</a></li>'
 assert.equal(readPIBIndex(index,now)[0].listed,now)
 assert.equal(parseBulletin('PIB',release,now)[0].title,'Science & research')
 assert.equal(parseBulletin('PIB',release.replace('pib.gov.in','other.test'),now).length,0)
 assert.equal(parseBulletin('NTA',notice.repeat(2),now).length,1)
 assert.equal(parseBulletin('NTA',notice.replace('nta.ac.in','other.test'),now).length,0)
 assert.equal(parseBulletin('NTA',notice,now+30*86400000).length,0)
 const role={title:'Analyst',location:{name:'India'},absolute_url:'https://job-boards.greenhouse.io/glance/jobs/123'}
 assert.equal(parseBulletin('Glance',JSON.stringify({jobs:[role,{...role,location:{name:'Paris'}}]}),now).length,1)
 const lever=JSON.stringify([{text:'Analyst',hostedUrl:'https://jobs.lever.co/meesho/aa-bb',categories:{location:'Bengaluru, India'}}])
 let attempts=0
 globalThis.fetch=async url=>{
  attempts++
  if(url.includes('pib.gov.in'))return new Response(index)
  if(url.includes('nta.ac.in'))return new Response(notice)
  if(url.includes('lever.co'))return new Response(lever)
  return Response.json({jobs:[role]})
 }
 const [d,e]=await Promise.all([dailyBrief(DB),dailyBrief(DB)])
 assert.equal(attempts,5)
 assert.deepEqual(d,e)
 assert(d.rows.some(x=>x.kind==='Jobs'))
 assert(d.rows.some(x=>x.kind==='Exams'))
 assert(d.rows.some(x=>x.kind==='Current affairs'))
 assert.equal(d.sources.filter(s=>s.stale).length,1)
 assert(sql.prepare('SELECT COUNT(*) n FROM public_bulletin').get().n===1)
 await dailyBrief(DB);assert.equal(attempts,5)
 const originalNow=Date.now
 try{
  globalThis.fetch=async()=>{throw Error('offline')}
  Date.now=()=>now+20*60000
  const stale=await dailyBrief(DB)
  assert(stale.sources.every(s=>s.stale))
  assert(stale.rows.some(x=>x.kind==='Jobs'))
  Date.now=()=>now+7*3600000
  assert(!(await dailyBrief(DB)).rows.some(x=>x.kind==='Jobs'))
 }finally{Date.now=originalNow}
 console.log('Feed allowlists, dates, parallel refresh, shared cache, degraded service and stale listing expiry passed.')
}finally{globalThis.fetch=realFetch;sql.close()}
