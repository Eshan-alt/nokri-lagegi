import assert from 'node:assert/strict'
import fs from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {handle} from '../.vercel/output/functions/service.func/index.mjs'
const db=new DatabaseSync(':memory:')
db.exec(fs.readFileSync('.vercel/output/functions/service.func/schema.sql','utf8'))
let cookie=''
const credentials={email:'qa@example.invalid',password:crypto.randomUUID()}
const profile={name:'Test',degree:'BTech',company:'Example',role:'Engineer',minutes:'30'}
async function call(path,body,method=body?'POST':'GET',env={}){
 const r=await handle(new Request('https://example.test/api/'+path,{method,headers:{cookie,origin:'https://example.test','content-type':'application/json'},body:JSON.stringify(body)}),db,env)
 const data=await r.json()
 assert.equal(r.status,200,JSON.stringify(data))
 if(r.headers.has('set-cookie'))cookie=r.headers.get('set-cookie').split(';')[0]
 return data
}
await call('auth/register',credentials)
await call('account/register',{profile})
await call('account/progress',{profile,progress:{notes:['saved'] }},'PUT')
const old=cookie
await call('auth/logout',{})
cookie=old
assert.equal((await call('account')).signedIn,false)
await call('auth/login',credentials)
const account=await call('account')
assert.equal(account.progress.notes[0],'saved')
assert.equal(account.premium,false)
assert.equal((await call('account',undefined,'GET',{PREMIUM_USER_IDS:db.prepare('SELECT id FROM credentials').get().id})).premium,true)
console.log('Account, login, revocation, progress and Pro checks passed')

if(process.env.VERCEL_ENV==='production'){
 const {put,head,get,del}=await import('@vercel/blob')
 const key='checks/'+crypto.randomUUID()
 const opts={access:'private',addRandomSuffix:false}
 await put(key,'first',opts)
 try{
  const version=await head(key)
  await put(key,'second',{...opts,ifMatch:version.etag.replace(/^"|"$/g,'')})
  const result=await get(key,{access:'private',useCache:false})
  assert.equal(await new Response(result.stream).text(),'second')
  console.log('Private storage update verified')
 }finally{await del(key)}
}
