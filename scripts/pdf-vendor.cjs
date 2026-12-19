// Package the installed pdf-lib distribution for local browser processing.
const fs=require('fs'),path=require('path'),ids=new Map(),chunks=[],licences=new Set()
function add(file){
 if(ids.has(file))return ids.get(file)
 const id=ids.size;ids.set(file,id)
 let dir=path.dirname(file)
 while(dir!=='/'&&!fs.existsSync(dir+'/package.json'))dir=path.dirname(dir)
 for(const n of ['LICENSE','LICENSE.md','LICENSE.txt','LICENSE-MIT'])if(fs.existsSync(dir+'/'+n))licences.add(fs.readFileSync(dir+'/'+n,'utf8'))
 let s=fs.readFileSync(file,'utf8').replace(/^\/\/# sourceMappingURL=.*$/gm,'')
 if(file.endsWith('.json'))s='module.exports='+s
 else s=s.replace(/\brequire\(['"]([^'"]+)['"]\)/g,(_,name)=>'get('+add(require.resolve(name,{paths:[path.dirname(file)]}))+')')
 chunks[id]='function(module,exports,get){\n'+s+'\n}'
 return id
}
add(require.resolve('pdf-lib'))
fs.writeFileSync('web/pdfVendor.js','/*'+[...licences].join('\n').replaceAll('*/','* /')+'*/\nwindow.PDFLib=(()=>{const f=['+chunks.join(',')+'],m=[];function get(i){if(!m[i]){m[i]={exports:{}};f[i](m[i],m[i].exports,get)}return m[i].exports}return get(0)})()')
