import {DatabaseSync} from 'node:sqlite'
import {randomBytes,scryptSync,timingSafeEqual,createHash} from 'node:crypto'
import fs from 'node:fs'
import {get,put,head} from '@vercel/blob'
import worker from './worker.mjs'
const hash=s=>createHash('sha256').update(s).digest('hex')
const key='accounts-v1.sqlite'
const cookie='__Host-nokri'
const json=(error,status)=>Response.json({error},{status})
const sql=fs.readFileSync(new URL('./schema.sql',import.meta.url),'utf8')
export async function handle(req,db,env){
 const path=new URL(req.url).pathname
 const token=req.headers.get('cookie')?.match(/(?:^|; )__Host-nokri=([a-f0-9]{64})(?:;|$)/)?.[1]
 const now=Date.now()
 if(req.method!=='GET'&&req.headers.get('origin')!==new URL(req.url).origin&&path!=='/api/billing/webhook')return json('Invalid origin',403)
 if(path.startsWith('/api/auth/')){
  if(req.method!=='POST')return json('POST required',405)
  const action=path.split('/').pop()
  const finish=t=>Response.json({ok:true},{headers:{'Set-Cookie':cookie+'='+t+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+(t?604800:0)}})
  if(action==='logout'){
   if(token)db.prepare('DELETE FROM sessions WHERE token=?').run(hash(token))
   return finish('')
  }
  if(!['register','login'].includes(action))return json('Invalid action',404)
  const input=await req.json().catch(()=>null)
  const email=String(input?.email||'').trim().toLowerCase(),pw=input?.password
  if(!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)||email.length>254||typeof pw!=='string'||pw.length<12||pw.length>128)return json('Enter a valid email and a password of 12–128 characters.',400)
  db.prepare('DELETE FROM attempts WHERE at<?').run(now-900000)
  const ip=hash(req.headers.get('x-vercel-forwarded-for')||req.headers.get('x-real-ip')||'unknown')
  if(db.prepare('SELECT count(*) n FROM attempts WHERE ip=? OR email=?').get(ip,email).n>=12)return json('Try again in 15 minutes.',429)
  db.prepare('INSERT INTO attempts VALUES(?,?,?)').run(ip,email,now)
  let row=db.prepare('SELECT * FROM credentials WHERE email=?').get(email)
  const salt=row?.salt||randomBytes(16).toString('hex')
  const digest=scryptSync(pw,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024})
  if(action==='register'){
   if(row)return json('Unable to register. Try signing in.',409)
   row={id:crypto.randomUUID()}
   db.prepare('INSERT INTO credentials VALUES(?,?,?,?)').run(row.id,email,salt,digest)
  }else if(!row||!timingSafeEqual(row.digest,digest))return json('Incorrect email or password.',401)
  const val=randomBytes(32).toString('hex')
  db.prepare('DELETE FROM sessions WHERE expires<=? OR token=?').run(now,hash(token||''))
  db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(hash(val),row.id,now+604800000)
  return finish(val)
 }
 const user=token&&db.prepare('SELECT c.id,c.email FROM credentials c JOIN sessions s ON s.uid=c.id WHERE s.token=? AND expires>?').get(hash(token),now)
 const headers=new Headers()
 for(const k of ['origin','content-type','x-razorpay-signature','authorization'])if(req.headers.has(k))headers.set(k,req.headers.get(k))
 if(user){
  headers.set('oai-authenticated-user-id',user.id)
  headers.set('oai-authenticated-user-email',user.email)
 }
 const DB={prepare(q){const stmt=db.prepare(q);let v=[];return {bind(...args){v=args;return this},first(){return stmt.get(...v)||null},all(){return {results:stmt.all(...v)}},run(){return {meta:stmt.run(...v)}}}}}
 return worker.fetch(new Request(req,{headers}),{...env,DB})
}
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store')
 const url=new URL(req.url,'https://'+req.headers.host)
 const route=url.searchParams.get('_route')
 if(route!==null){url.pathname='/'+route;url.searchParams.delete('_route')}
 const opts={method:req.method,headers:req.headers}
 if(!['HEAD','GET'].includes(req.method)){
  const chunks=[]
  for await(const chunk of req)chunks.push(Buffer.from(chunk))
  opts.body=Buffer.concat(chunks)
 }
 const request=new Request(url,opts)
 const file='/tmp/'+crypto.randomUUID()+'.sqlite'
 let db
 try{
  let response
  if(['/api/public-jobs','/api/brief'].includes(url.pathname)||(!req.headers.cookie?.includes(cookie+'=')&&!url.pathname.startsWith('/api/'))){
   response=await worker.fetch(new Request(url),{})
  }else{
   const version=await head(key).catch(e=>{if(e.constructor.name!=='BlobNotFoundError')throw e})
   const old=await get(key,{access:'private',useCache:false})
   if(old){
    if(!version||version.etag!==(await head(key)).etag)throw Error('Concurrent update')
    if(old.statusCode!==200||!old.blob.etag)throw Error('Missing version')
    fs.writeFileSync(file,Buffer.from(await new Response(old.stream).arrayBuffer()),{mode:0o600})
   }
   db=new DatabaseSync(file)
   if(!old)db.exec(sql)
   const before=db.prepare('SELECT total_changes() n').get().n
   response=await handle(request,db,process.env)
   const dirty=!old||db.prepare('SELECT total_changes() n').get().n!==before
   db.close();db=null
   if(dirty&&response.status<500)await put(key,fs.readFileSync(file),{access:'private',addRandomSuffix:false,contentType:'application/octet-stream',...(old?{ifMatch:version.etag.replace(/^"|"$/g,'')}:{})})
  }
  res.statusCode=response.status
  response.headers.forEach((v,k)=>{if(k!=='cache-control')res.setHeader(k,v)})
  res.end(Buffer.from(await response.arrayBuffer()))
 }catch(e){
  console.error(e.name,e.code||'storage',e.stack?.split('\n')[1],e.constructor.name,e.message.replace(/[a-zA-Z0-9_-]{14,}/g,'*').slice(0,140))
  res.statusCode=503;res.end('{"error":"Please retry. Your changes were not saved."}')
 }finally{db?.close();fs.rmSync(file,{force:true})}
}
