import fs from 'node:fs'
import worker from '../dist/server/index.js'
const out='.vercel/output/', fn=out+'functions/service.func/'
fs.mkdirSync(fn,{recursive:true})
fs.mkdirSync(out+'static',{recursive:true})
const write=fs.writeFileSync
const src=fs.readFileSync('dist/server/index.js','utf8')
for(const p of Object.keys(JSON.parse(src.split('\n')[0].slice(15,-1)))){
 const res=await worker.fetch(new Request('https://localhost'+p),{})
 if(!res.ok)throw Error(p)
 write(out+'static'+(p==='/'?'/index.html':p),Buffer.from(await res.arrayBuffer()))
}
write(fn+'worker.mjs',src)
write(fn+'index.mjs',`import worker from './worker.mjs'
export default async function handler(req,res){
const url=new URL(req.url,'https://localhost');if(url.searchParams.has('_route'))url.pathname='/api/'+url.searchParams.get('_route')
if(req.method!=='GET'){res.statusCode=503;res.end('{"error":"Account services unavailable"}');return}
const response=await worker.fetch(new Request(url),{})
res.statusCode=response.status
response.headers.forEach((v,k)=>res.setHeader(k,v))
res.end(Buffer.from(await response.arrayBuffer()))
}`)
write(fn+'.vc-config.json',JSON.stringify({runtime:'nodejs24.x',handler:'index.mjs',launcherType:'Nodejs'}))
write(out+'config.json',JSON.stringify({version:3,routes:[{src:'/api/(.*)',dest:'/service?_route=$1'}]}))