import fs from 'node:fs'
import worker from '../dist/server/index.js'
const out='.vercel/output/', fn=out+'functions/service.func/'
fs.mkdirSync(fn,{recursive:true})
fs.mkdirSync(out+'static',{recursive:true})
const write=fs.writeFileSync
const src=fs.readFileSync('dist/server/index.js','utf8')
const free=JSON.parse(src.split('\n')[1].slice('const FREE = '.length,-1))
const routes=[{src:'/api/(.*)',dest:'/service?_route=api/$1'},{src:'/',dest:'/service?_route='}]
for(const p of Object.keys(JSON.parse(src.split('\n')[0].slice(15,-1)))){
 if(p==='/')continue
 if(Object.hasOwn(free,p)){routes.push({src:p.replaceAll('.','[.]'),dest:'/service?_route='+p.slice(1)});continue}
 const res=await worker.fetch(new Request('https://localhost'+p),{})
 if(!res.ok)throw Error(p)
 write(out+'static'+p,Buffer.from(await res.arrayBuffer()))
}
write(fn+'worker.mjs',src)
fs.copyFileSync('scripts/service.mjs',fn+'index.mjs')
fs.cpSync('node_modules',fn+'node_modules',{recursive:true,dereference:true})
write(fn+'schema.sql',fs.readdirSync('drizzle').filter(f=>f.endsWith('.sql')).sort().map(f=>fs.readFileSync('drizzle/'+f,'utf8')).join('\n')+`
CREATE TABLE credentials(id TEXT PRIMARY KEY,email TEXT UNIQUE,salt TEXT,digest BLOB);
CREATE TABLE sessions(token TEXT PRIMARY KEY,uid TEXT,expires INTEGER);
CREATE TABLE attempts(ip TEXT,email TEXT,at INTEGER);
`)
write(fn+'.vc-config.json',JSON.stringify({runtime:'nodejs24.x',handler:'index.mjs',launcherType:'Nodejs'}))
write(out+'config.json',JSON.stringify({version:3,routes}))
