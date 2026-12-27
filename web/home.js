// The opening quiz works for guests. Only finished attempts enter study history.
const warmup = [
 ['Aptitude','A team reviewed 240 applications. How many did they shortlist if 15% made the cut?',['24','30','36','48'],2,'10% is 24 and 5% is 12. Add them to get 36.'],
 ['Reasoning','Aman presents before Noor. Riya presents after Noor. Who presents second?',['Aman','Noor','Riya','Cannot tell'],1,'The only possible order is Aman, Noor, Riya.'],
 ['Verbal','Which sentence is correct?',['The team has finished.','The team have finish.','Team has finish.','The team finishing.'],0,'Here “team” acts as one unit. Use “has” with the past participle “finished”.']
]
let warmIndex=0, warmAnswers=[]
function warmPick(n){
 if(warmIndex>=warmup.length||warmAnswers.length!==warmIndex)return
 warmAnswers.push(n)
 render()
}
function warmNext(){
 if(warmIndex===warmup.length){warmIndex=0;warmAnswers=[]}
 else if(warmAnswers.length===warmIndex+1){
  warmIndex++
  if(warmIndex===warmup.length){
   let score=0
   warmup.forEach((q,i)=>{if(remember(q,warmAnswers[i],'warm-'+i))score++})
   state.history.push({date:today(),type:'Quiz',title:'Placement warm-up',score,total:warmup.length})
   recordStudy('Quiz'); save()
  }
 }
 render()
}
function warmView(){
 const item=warmup[warmIndex],choice=warmAnswers[warmIndex]
 if(!item){
  const missed=warmup.filter((q,i)=>q[3]!==warmAnswers[i])
  return `<div class="w-result"><strong>${3-missed.length} / 3</strong><h2>${missed.length?'One more round?':'All three correct!'}</h2>
  <p>${missed.length?'Review your missed questions in '+missed.map(q=>q[0].toLowerCase()).join(' and ')+'.':'Try five timed questions, including two for your target role.'}</p>
  <div>${missed.length?btn('Review mistakes','Mistake review'):btn('Try the sprint','Daily sprint')} <button class="ghost" onclick="warmNext()">Retry</button></div></div>`
 }
 const [category,question,options,answer,why]=item
 return `<div class="w-label"><b>${category}</b><span>Question ${warmIndex+1} of 3</span></div>
 <div class="w-track">${warmup.map((_,i)=>`<i class="${i<=warmIndex?'lit':''}"></i>`).join('')}</div>
 <h2>${question}</h2><div class="w-choices">${options.map((v,i)=>`<button class="${choice==null?'':i===answer?'right':i===choice?'wrong':''}" onclick="warmPick(${i})" ${choice==null?'':'disabled'}><span>${'ABCD'[i]}</span>${v}</button>`).join('')}</div>
 ${choice==null?'<p class="w-tip">Choose an answer to see the explanation.</p>':`<div class="w-reason"><p><b>${choice===answer?'Correct!':'Try again next time.'}</b> ${why}</p><button onclick="warmNext()">${warmIndex===2?'See score':'Next question'}</button></div>`}`
}
const shortcuts=[
 ['Mock interviews','Practise an HR round','M4 4h16v12H9l-5 4z M8 9h8M8 12h5'],
 ['Resume builder','Export a PDF','M5 3h10l4 4v14H5z M9 9h4M9 13h6M9 17h6'],
 ['Coding lab','Run test cases','M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16'],
 ['Jobs & exams','Find openings','M3 7h18v13H3z M8 7V4h8v3M3 11l9 3 9-3M12 12v4']
]
function launchCareer(id){
 pathOpen=id
 go('Career paths')
}
function filterLanding(input){
 const term=input.value.toLowerCase().trim()
 const found=careerPaths.filter(p=>(p.name+' '+p.group+' '+p.job).toLowerCase().includes(term))
 $('#role-list').innerHTML=roleList(found)
}
function roleList(list){
 return list.slice(0,6).map(p=>`<button onclick="launchCareer('${p.id}')"><span>${esc(p.group)}</span>${esc(p.name)}</button>`).join('')||'<p>No match. Try “data”, “sales” or “design”.</p>'
}
function policyInfo(){
 return `<details id="privacy"><summary>Where is my progress saved?</summary><p>Guest practice stays in this browser. A registered profile stores your email, study preferences and progress, including saved resume drafts and applications, in the site database. Signing out clears this browser’s account copy. Avoid entering sensitive details on shared devices. Forum posts are visible to other members. Voice recognition may use your browser provider’s servers.</p></details>
 <details><summary>How does Pro access work?</summary><p>Share your invitation link with five friends. Each must be a new user who completes registration through your link. Every five qualifying registrations adds 30 days. ${account.billing?.enabled?'Paid passes also last 30 days and do not renew automatically.':'Paid checkout is closed. You can still earn Pro through referrals.'}</p></details>
 <details><summary>Does practice guarantee a job?</summary><p>No. Scores are for self-assessment. Check dates, eligibility and fees directly with each employer or exam authority before applying.</p></details>`
}
landing=function(){
 const favs=activeGoal()===1?['ssc','rail','bankexam','civilservice','publicadmin','legal']:activeGoal()===2?['data','return','remote','analyst','pm','cloud']:['frontend','data','ux','service','accounts','qa']
 const picked=[...careerPaths].sort((a,b)=>Number(favs.includes(b.id))-Number(favs.includes(a.id)))
 return `<div class="nl-home"><header><div class="nl-wrap nl-head">${brand()}<nav><a href="#goals">My goal</a><button onclick="openNews()">Daily news</button><a href="#careers">Career paths</a><a href="#pricing">Plans</a></nav><div>${accountButton()}</div></div></header>
 <main><div class="nl-wrap">
 <section class="nl-hero"><div class="nl-lead"><div class="nl-kicker">For students &amp; graduates</div>
 <h1>Big dreams.<br>Better prep.<br><span>Nokri lagegi.</span></h1>
 <p>Prepare for campus placements, government exams or a job switch with a daily plan built around your goal.</p>
 <div class="nl-actions">${btn(account.registered||studyData().goal!=null?'My plan':'Start free practice',account.registered||studyData().goal!=null?'My plan':'Daily sprint','lime')}${btn('Explore 56 career paths','Career paths','nl-alt')}</div></div>
 <div class="nl-sheets"><div class="nl-quiz" aria-live="polite">${warmView()}</div></div></section>
 ${goalMenu()}${newsStrip()}<div class="nl-tools" id="practice">${shortcuts.map(([name,desc,icon])=>`<button onclick="go('${name}')"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon}"/></svg><span>${name}<small>${desc}</small></span></button>`).join('')}</div>
 <section class="nl-section" id="careers"><div class="nl-row"><div><h2>Find your career path</h2><p>Each path includes three short lessons, a quiz and a work sample.</p></div><input type="search" aria-label="Search career paths" placeholder="Search 56 career paths" oninput="filterLanding(this)"></div>
 <div id="role-list">${roleList(picked)}</div>${btn('Browse all career paths','Career paths','ghost')}</section>
 <section class="nl-section" id="pricing"><h2>Choose your plan</h2><p>Start free. Earn 30 days of Pro with five successful referrals.</p>${pricing()}</section>
 <section class="nl-section nl-faq"><h2>Before you start</h2>${policyInfo()}</section>
 </div></main><footer class="nl-wrap">${brand()}<span>Career prep for students and graduates</span><a href="/guide.pdf">Student guide (PDF)</a></footer></div>`
}
render()
