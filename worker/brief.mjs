// A bounded, public cache. The only outbound requests are to the fixed sources below.
const minuteMs=60000,dayMs=86400000
const pibDaily='https://www.pib.gov.in/Allrel.aspx?lang=1&reg=1'
const bulletinSources={
 PIB:'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=1',
 NTA:'https://nta.ac.in/',
 Meesho:'https://api.lever.co/v0/postings/meesho?mode=json&limit=60',
 Razorpay:'https://boards-api.greenhouse.io/v1/boards/razorpaysoftwareprivatelimited/jobs',
 Glance:'https://boards-api.greenhouse.io/v1/boards/glance/jobs'
}
function plainText(raw=''){
 return raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]*>/g,' ')
 .replace(/&(amp|nbsp|quot|apos|lt|gt|#39|#8217|#160);/gi,(_,s)=>({amp:'&',nbsp:' ',quot:'"',apos:"'",lt:'<',gt:'>','#39':"'",'#8217':"'",'#160':' '})[s.toLowerCase()])
 .replace(/\s+/g,' ').trim().slice(0,260)
}
function recentDate(ms,now){
 return Number.isFinite(ms)&&ms>now-21*dayMs&&ms<=now+dayMs?ms:0
}
function cleanLink(raw,base,host,path){
 try{
  const u=new URL(raw.replace(/&amp;/g,'&').trim(),base||undefined)
  if(u.username||u.password||u.port||!['http:','https:'].includes(u.protocol)||!host.test(u.hostname)||!path.test(u.pathname))return
  u.protocol='https:'
  return u
 }catch{}
}
// The daily directory does not timestamp individual releases. Record the listing day
// separately so it cannot be mistaken for a confirmed publication timestamp.
export function readPIBIndex(text,now){
 const rows=[]
 for(const m of text.matchAll(/<a\b[^>]*?\bhref\s*=\s*["']([^"']*PressRelease(?:Detail|Page|Iframe)\.aspx\?[^"']*)["'][^>]*>([\s\S]*?)<\/a>/ig)){
  const url=cleanLink(m[1],pibDaily,/^(www\.)?pib\.gov\.in$/, /^\/PressRelease(?:Detail|Page|Iframe)\.aspx$/i)
  const id=url?.search.match(/(?:\?|&)PRID=(\d+)/i)?.[1]
  const title=plainText(m[2])
  if(id&&title.length>=15)rows.push({source:'PIB',title,listed:now,url:'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID='+id,kind:'Current affairs'})
  if(rows.length>=40)break
 }
 return [...new Map(rows.map(x=>[x.url,x])).values()]
}
function readPIB(text,now){
 const rows=[]
 for(const part of text.split(/<item(?:\s[^>]*)?>/i).slice(1,100)){
  const tag=name=>plainText(part.match(new RegExp('<'+name+'[^>]*>([\\s\\S]*?)</'+name+'>','i'))?.[1])
  const title=tag('title'),url=cleanLink(tag('link'),bulletinSources.PIB,/^(www\.)?pib\.gov\.in$/, /^\/PressRelease(?:Detail|Page|Iframe)\.aspx$/i)
  const id=url?.search.match(/(?:\?|&)PRID=(\d+)/i)?.[1]
  const published=recentDate(Date.parse(tag('pubDate').replace(/ IST$/,' +0530')),now)
  if(!id||!title||!published)continue
  rows.push({source:'PIB',title,published,url:'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID='+id,kind:'Current affairs'})
 }
 return rows
}
function readNTA(text,now){
 const rows=[]
 for(const m of text.matchAll(/<a\b[^>]*?\bhref\s*=\s*["']([^"']*\/?Download\/Notice\/Notice_(\d{4})(\d\d)(\d\d)\d+\.pdf)["'][^>]*>([\s\S]*?)<\/a>/ig)){
  const [,raw,y,mo,d,body]=m
  const url=cleanLink(raw,bulletinSources.NTA,/^(www\.)?nta\.(ac|gov)\.in$/, /^\/Download\/Notice\/Notice_\d+\.pdf$/i)
  const published=recentDate(Date.parse(`${y}-${mo}-${d}T00:00:00+05:30`),now)
  if(!url||!published)continue
  const prior=text.slice(Math.max(0,m.index-800),m.index).split(/<\/(?:li|tr|a)>|<li\b[^>]*>/i).at(-1)
  const own=plainText(body).replace(/read more.*$/i,'').trim()
  const title=(own.length>16?own:plainText(prior).replace(/^\W+/,'').trim()).replace(/^NTA (Advance |Display of |Facility to )/,'$1')
  if(title.length<12)continue
  rows.push({source:'NTA',title,published,url:url.href,kind:'Exams'})
  if(rows.length>=25)break
 }
 return rows
}
function readVacancies(source,text){
 const lever=source==='Meesho',parsed=JSON.parse(text)
 const list=lever?parsed:parsed.jobs
 const board=source==='Razorpay'?'razorpaysoftwareprivatelimited':'glance'
 const jobs=[]
 for(const row of list){
  const link=lever?cleanLink(row.hostedUrl,'',/^jobs\.lever\.co$/,/^\/meesho\/[a-f\d-]+\/?$/i):
   cleanLink(row.absolute_url,'',/^(job-boards|boards)\.greenhouse\.io$/,new RegExp('^/'+board+'/jobs/[0-9]+/?$'))
  const title=plainText(lever?row.text:row.title)
  const location=plainText(lever?row.categories?.location:row.location?.name)
  if(!title||!link||!/\b(india|bangalore|bengaluru|chennai|gurugram|gurgaon|mumbai|kolkata|pune|delhi|noida|hyderabad|ahmedabad|chandigarh|jaipur|karnataka|kerala|lucknow)\b/i.test(location))continue
  jobs.push({title,url:link.origin+link.pathname,source,location,kind:'Jobs'})
 }
 return jobs.slice(0,60)
}
export function parseBulletin(source,text,now){
 const rows=source==='PIB'?readPIB(text,now):source==='NTA'?readNTA(text,now):readVacancies(source,text)
 return [...new Map(rows.map(r=>[r.url,r])).values()]
}
async function readSource(source,now){
 if(source==='PIB'){
  try{
   const index=await fetch(pibDaily,{signal:AbortSignal.timeout(4400)})
   const rows=index.ok?readPIBIndex((await index.text()).slice(0,1200000),now):[]
   if(rows.length)return {rows,updated:now}
  }catch{}
 }
 const response=await fetch(bulletinSources[source],{signal:AbortSignal.timeout(source==='PIB'?3600:6500),headers:{Accept:'application/rss+xml, text/html, application/json, */*'}})
 if(!response.ok||Number(response.headers.get('Content-Length'))>3000000)throw Error('Unavailable')
 const rows=parseBulletin(source,(await response.text()).slice(0,3000000),now)
 if(!rows.length)throw Error('Empty feed')
 return {rows,updated:now}
}
// A couple of dated source links keep an outage useful during launch. They expire.
function launchNotices(now){
 return [
 ['2026-12-27','UGC NET December 2026 · provisional answer keys and challenge window','20261227162701'],
 ['2026-12-27','SWAYAM · city slip for course IMB26_MG250','20261227210544'],
 ['2026-12-25','My NTA Profile · registration update for candidates','20261225195503']
 ].map(([date,title,id])=>({source:'NTA',title,published:Date.parse(date+'T00:00:00+05:30'),url:'https://nta.ac.in/Download/Notice/Notice_'+id+'.pdf',kind:'Exams',curated:true})).filter(x=>x.published<=now&&now-x.published<7*dayMs)
}
let briefMemo,briefPending
async function collectBulletin(DB,now){
 let old=briefMemo
 try{
  const stored=await DB?.prepare('SELECT body FROM public_bulletin WHERE id=1').first()
  if(stored)old=JSON.parse(stored.body)
 }catch{}
 if(old?.revision===2&&old.next>now)return old
 const sections={}
 await Promise.all(Object.keys(bulletinSources).map(async key=>{
  try{sections[key]=await readSource(key,now)}
  catch{
   const previous=old?.sections[key]
   const keep=previous?.updated>now-(key==='PIB'||key==='NTA'?2*dayMs:6*3600000)
   sections[key]=keep?{...previous,stale:true}:{rows:[],updated:null,stale:true}
  }
 }))
 const ok=Object.values(sections).some(s=>!s.stale)
 const result={revision:2,checked:now,next:now+(ok?15:5)*minuteMs,sections}
 try{
  await DB?.prepare('INSERT INTO public_bulletin(id,body,checked) VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET body=excluded.body,checked=excluded.checked WHERE excluded.checked>public_bulletin.checked').bind(JSON.stringify(result),now).run()
 }catch{}
 return result
}
export async function dailyBrief(DB){
 const now=Date.now()
 if(!(briefMemo?.next>now)){
  briefPending??=collectBulletin(DB,now).finally(()=>{briefPending=null})
  briefMemo=await briefPending
 }
 const {sections,checked,next}=briefMemo
 const sources=Object.entries(sections).map(([name,{updated,stale}])=>({name,updated,stale:!!stale}))
 const rows=Object.values(sections).flatMap(s=>s.rows).filter(x=>!x.published||recentDate(x.published,now))
 for(const item of launchNotices(now))if(!rows.some(x=>x.url===item.url))rows.push(item)
 const issue=Date.parse('2026-12-27T00:00:00+05:30')
 if(!rows.some(x=>x.source==='PIB')&&now>=issue&&now<issue+5*dayMs){
  for(const [id,title] of [['2355438','ICAR reviews agricultural research and education in 2026'],['2355502','Consumer protection and changes to legal metrology']]){
   rows.push({kind:'Current affairs',source:'PIB',title,published:issue,curated:true,url:'https://www.pib.gov.in/PressReleaseDetail.aspx?PRID='+id})
  }
 }
 rows.sort((a,b)=>(b.published||b.listed||0)-(a.published||a.listed||0))
 return {rows,sources,checked,next}
}
