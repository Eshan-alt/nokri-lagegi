import {readFile,writeFile,mkdir,rm,cp} from 'node:fs/promises'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
import {makeFree} from './tiers.mjs'
const root=resolve(import.meta.dirname,'..'),dir=resolve(root,'dist')
const web=path=>readFile(resolve(root,'web',path),'utf8')
const html=await web('index.html')
const types={js:'text/javascript',css:'text/css',svg:'image/svg+xml'}
const assets={'/':{type:'text/html; charset=UTF-8',body:html}}
// Only explicit script and stylesheet references, the icon and the on-demand PDF library are public.
const files=new Set(['pdfVendor.js','icon.svg'])
for(const [,file] of html.matchAll(/(?:src|href)="([a-zA-Z0-9.-]+\.(?:js|css))"/g))files.add(file)
for(const file of files){
 const body=await web(file)
 if(file.endsWith('.js'))new Function(body) // compile only, before packaging
 const type=types[file.split('.').at(-1)]+'; charset=UTF-8'
 const etag='"'+createHash('sha256').update(body).digest('hex').slice(0,24)+'"'
 assets['/'+file]={type,body,etag}
}
assets['/guide.pdf']={type:'application/pdf',body:(await readFile(resolve(root,'web/guide.pdf'))).toString('base64')}
const free=makeFree(assets)
const modules=await Promise.all(['feed','brief','billing'].map(async name=>
 (await readFile(resolve(root,'worker',name+'.mjs'),'utf8')).replace(/^export /gm,'')))
const output=[
 'const ASSETS = '+JSON.stringify(assets)+';',
 'const FREE = '+JSON.stringify(free)+';',
 ...modules,await readFile(resolve(root,'worker/index.js'),'utf8')
].join('\n')
await rm(dir,{recursive:true,force:true})
await mkdir(resolve(dir,'server'),{recursive:true})
await mkdir(resolve(dir,'.openai'),{recursive:true})
await writeFile(resolve(dir,'server/index.js'),output)
await cp(resolve(root,'.openai/hosting.json'),resolve(dir,'.openai/hosting.json'))
await cp(resolve(root,'drizzle'),resolve(dir,'drizzle'),{recursive:true})
console.log('Built Worker with '+Object.keys(assets).length+' routes and '+Object.keys(free).length+' tier-specific assets.')
