const readingList=()=>studyData().readingList??=[]
const seenList=()=>studyData().seenNews??=[]
let bulletin=null,bulletinLoading=false,bulletinError=false,bulletinTab='All',bulletinTerm='',bulletinLimit=12,bulletinFilter='All'
const stampIST=(ms,clock=false)=>new Date(ms).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric',...(clock?{hour:'numeric',minute:'2-digit'}:{})})
const officialBoards=[
 ['NTA notices','nta.ac.in/'],['PIB releases','www.pib.gov.in/Allrel.aspx?lang=1&reg=1'],
 ['SSC','ssc.gov.in'],['UPSC notifications',upNotice],['IBPS','www.ibps.in'],['Railways','www.rrbcdg.gov.in'],
 ['Internships','internship.aicte-india.org/'],['Meesho','jobs.lever.co/meesho'],['Razorpay','job-boards.greenhouse.io/razorpaysoftwareprivatelimited'],['Glance','job-boards.greenhouse.io/glance']
]
function newsItems(){
 return bulletinTab==='Saved'?readingList():bulletin?.rows||[]
}
function newsLink(item){
 if(!/^https:\/\/(?:www\.)?(?:pib\.gov\.in|nta\.(?:gov|ac)\.in|jobs\.lever\.co|(?:job-boards|boards)\.greenhouse\.io)\//i.test(item.url))return ''
 return `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" onclick="markStory(this.href)">${item.kind==='Jobs'?'View opening':item.source==='NTA'?'Official PDF':'Read source'}</a>`
}
function markStory(url){
 const rows=seenList()
 if(!rows.includes(url)){rows.unshift(url);if(rows.length>120)rows.pop();save()}
}
function newsAction(i,action){
 const row=newsItems()[i]
 if(!row)return
 if(action==='track'){
  if(row.kind!=='Jobs')return
  if(trackFeedCard({c:row.source,r:row.title,url:row.url,date:''}))toast('Added to application tracker.')
 }else if(action==='read'){
  if(seenList().includes(row.url)){studyData().seenNews=seenList().filter(u=>u!==row.url);save()}
  else markStory(row.url)
 }else{
  const pos=readingList().findIndex(r=>r.url===row.url)
  if(pos===-1){
   if(readingList().length>=50)return toast('You have 50 saves. Remove one to save another.')
   readingList().unshift({...row,saved:today()})
  }else readingList().splice(pos,1)
  save()
 }
 paintNews()
}
function newsResults(){
 const terms=bulletinTerm.toLowerCase().trim().split(/\s+/)
 const hits=newsItems().map((x,i)=>[x,i]).filter(([x])=>
  (['Saved','All'].includes(bulletinTab)||x.kind===bulletinTab||(bulletinTab==='Following'&&watched(x)))&&
  (bulletinFilter!=='Unread'||!seenList().includes(x.url))&&
  (bulletinFilter!=='Early career'||x.kind==='Jobs'&&/graduate|intern|fresher|trainee|junior|associate|entry.level/i.test(x.title))&&
  (bulletinFilter!=='Today'||(x.published||x.listed)&&new Date(x.published||x.listed).toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'})===today())&&
  terms.every(t=>(x.title+' '+x.source+' '+(x.location||'')).toLowerCase().includes(t)))
 if(!hits.length)return `<div class="card"><h3>${bulletinLoading?'Checking official sources…':bulletinTab==='Saved'&&!readingList().length?'No saved items yet':'No matching updates'}</h3><p>${bulletinTab==='Saved'?'Use Save on any announcement or opening.':'Try another filter or check the official links below.'}</p></div>`
 return `<p class="news-count">${hits.length} results · ${readingList().length} saved</p><div class="news-grid">${hits.slice(0,bulletinLimit).map(([x,i])=>{
  const saved=readingList().some(y=>y.url===x.url),read=seenList().includes(x.url)
  const meta=x.kind==='Jobs'?x.location:x.listed?'Listed '+stampIST(x.listed):stampIST(x.published)
  const tracked=state.jobs.some(j=>j.url===x.url)
  return `<article class="card"><div class="news-meta"><span class="tag">${esc(x.source)}</span><span>${esc(meta)}${x.curated?' · Selected notice':''}${read?' · Read':''}</span></div>
  <h3>${esc(x.title)}</h3><div class="news-actions">${newsLink(x)}
  <button class="small ghost" aria-pressed="${saved}" onclick="newsAction(${i},'save')">${saved?'Unsave':'Save'}</button>
  ${x.kind==='Jobs'?tracked?btn('Tracked','Application tracker','soft small'):`<button class="small soft" onclick="newsAction(${i},'track')">Track</button>`:`<button class="small soft" onclick="newsAction(${i},'read')">${read?'Mark unread':'Mark read'}</button>`}</div>${x.kind==='Jobs'?'':releaseTools(x,i)}</article>`
 }).join('')}</div>${hits.length>bulletinLimit?'<button style="margin-top:16px" onclick="bulletinLimit+=12;paintNews()">Show more</button>':''}`
}
function paintNews(){
 if($('#newsRows'))$('#newsRows').innerHTML=newsResults()
}
function newsState(){
 if(bulletinLoading)return 'Checking the latest releases and vacancies…'
 if(!bulletin||bulletinError)return 'Cannot refresh right now. Check the official links or try again later.'
 const stale=bulletin.sources.filter(x=>x.stale).map(x=>x.name)
 return 'Checked '+stampIST(bulletin.checked,true)+' IST. '+(stale.length?'Refresh unavailable for '+stale.join(', ')+'. Saved notices or earlier results may appear.':'')
}
function newsFilter(tab){
 bulletinTab=tab;bulletinLimit=12;bulletinFilter='All';bulletinTerm=''
 render()
}
function openNews(tab='All'){
 bulletinTab=tab;bulletinLimit=12;bulletinFilter='All';bulletinTerm=''
 go('Daily news')
}
function newsPage(){
 return title('Daily news & jobs','Exam notices, current affairs and employer listings for India.',btn('Applications','Application tracker','ghost small'))+
 `<div class="nl-feed"><div class="news-tabs">${['All','Exams','Current affairs','Jobs','Following','Saved'].map(n=>`<button class="small ${bulletinTab===n?'':'ghost'}" aria-pressed="${bulletinTab===n}" onclick="newsFilter('${n}')">${n}</button>`).join('')}</div>
 ${watchEditor()}<div class="news-form"><input type="search" aria-label="Search updates" value="${esc(bulletinTerm)}" placeholder="Search by exam, employer, role or city" oninput="bulletinTerm=this.value;bulletinLimit=12;paintNews()">
 <select aria-label="Filter results" onchange="bulletinFilter=this.value;bulletinLimit=12;paintNews()">${['All','Unread',...(bulletinTab!=='Jobs'?['Today']:[]),...(['Jobs','All','Saved','Following'].includes(bulletinTab)?['Early career']:[])].map(x=>`<option ${x===bulletinFilter?'selected':''} value="${x}">${x==='Today'?'Notices dated today':x==='Early career'?'Early career titles':x}</option>`).join('')}</select>
 <button class="small" id="newsRefresh" onclick="fetchNews(true)" ${bulletinLoading?'disabled':''}>Refresh</button></div>
 <p id="newsStatus" class="news-count" role="status">${esc(newsState())}</p>
 <p class="news-count">Sources refresh on demand every 15 minutes. Check deadlines and eligibility with the issuer. Saved openings may have closed.</p>
 <div id="newsRows">${newsResults()}</div>
 <section class="card"><h3>Official sources</h3><div class="news-actions">${officialBoards.map(([name,url])=>linkJob(url,name)).join('')}</div><div id="sourceDetails">${sourceDetails()}</div></section></div>`
}
function sourceDetails(){
 return (bulletin?.sources||[]).map(s=>`<p class="news-count">${esc(s.name)} · ${s.updated?(s.stale?'Last successful update ':'Updated ')+stampIST(s.updated,true)+' IST':'Direct link only'}</p>`).join('')
}
async function fetchNews(force=false){
 if(bulletinLoading||(!force&&bulletin?.next>Date.now()))return
 bulletinLoading=true
 const button=$('#newsRefresh');if(button)button.disabled=true
 if($('#newsStatus'))$('#newsStatus').textContent=newsState()
 try{
  const response=await fetch('/api/brief',{signal:AbortSignal.timeout(12000)})
  if(!response.ok)throw Error()
  const fresh=await response.json()
  if(!Array.isArray(fresh.rows)||!Array.isArray(fresh.sources))throw Error()
  bulletin=fresh;bulletinError=false
 }catch{bulletinError=true}
 finally{
  bulletinLoading=false
  if($('#newsStatus'))$('#newsStatus').textContent=newsState()
  if($('#sourceDetails'))$('#sourceDetails').innerHTML=sourceDetails()
  if($('#newsRefresh'))$('#newsRefresh').disabled=false
  paintNews()
  if($('#newsTeaser'))$('#newsTeaser').innerHTML=teaser()
 }
}
function teaser(){
 const first=bulletin?.rows.find(r=>r.kind==='Exams')||bulletin?.rows.find(r=>r.kind==='Current affairs')
 return first?`<b>${esc(first.source)} · ${first.listed?'Listed '+stampIST(first.listed):stampIST(first.published)}</b> ${esc(first.title)}`:'Exam notices, current affairs and jobs in India'
}
function newsStrip(){
 return `<button class="nl-strip" onclick="openNews()"><strong>Daily news</strong><span id="newsTeaser">${teaser()}</span><span>View all</span></button>`
}
