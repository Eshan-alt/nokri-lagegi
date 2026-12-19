/* Daily drills, revision queue, and placement calendar. */
const dayText=()=>today(), shiftDay=(offset,base=dayText())=>new Date(Date.parse(base+'T12:00:00Z')+offset*86400000).toISOString().slice(0,10);
function studyData(){
 const d=state.study??={};
 d.errors??={};d.activity??={};d.rounds??=[];d.events??=[];return d
}
function recordStudy(kind){
 const s=studyData(),d=dayText();s.activity[d]=(s.activity[d]||0)+1;
 const index={Coding:1,Role:1,Speaking:2,Interview:2,Resume:3,Quiz:0}[kind];
 if(index!==undefined)(state.tasks[d]??=[])[index]=true
}
function activeDay(d){return !!(studyData().activity[d]||state.tasks[d]?.some(Boolean)||state.history.some(h=>h.date===d)||state.sessions?.some(x=>x.date===d))}
function streak(){let i=activeDay(today())?0:1,n=0;while(n<3650&&activeDay(shiftDay(-i++)))n++;return n}
const ownKeys=()=>Object.entries(studyData().errors).sort((a,b)=>a[1].due.localeCompare(b[1].due))
function qKey(q){let i=apt.indexOf(q);if(i!==-1)return 'a'+i;return 'r'+group()+'-'+bank[group()].findIndex(x=>x[0]===q[1])}
function remember(q,choice,id=qKey(q)){
 const s=studyData(),old=s.errors[id],ok=choice===q[3];
 if(!ok&&!old&&Object.keys(s.errors).length>=120)delete s.errors[Object.keys(s.errors)[0]];
 if(!ok)s.errors[id]={q,choice:choice??null,due:today(),times:(old?.times||0)+1,stage:0};
 else if(old&&old.due<=today()){
  old.stage++;if(old.stage>=3)delete s.errors[id];else old.due=shiftDay(old.stage===1?1:3)
 }
 return ok
}
let drill=null,drillTick=null;
function endDrill(){clearInterval(drillTick);drillTick=null;drill=null}
function shuffleStudy(list){let a=list.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function startDrill(review=false){
 const due=ownKeys().filter(([,x])=>x.due<=today());
 const entries=review?due.slice(0,10).map(([id,e])=>({id,q:e.q})):
 ['Aptitude','Reasoning','Verbal'].map(cat=>shuffleStudy(apt.filter(x=>x[0]===cat))[0]).concat(shuffleStudy(bank[group()]).slice(0,2).map(x=>{let a=shuffleStudy(x[1]);return [state.role,x[0],a,a.indexOf(x[1][x[2]]),x[3]]})).map(q=>({id:qKey(q),q}));
 if(!entries.length)return toast('No reviews are due today.');
 if(quiz?.cat==='Assessment'&&!quiz.done)return toast('Finish your timed assessment first.');
 endDrill();drill={review,entries,answers:[],index:0,deadline:review?null:Date.now()+300000,done:false};go('Daily sprint');
 if(!review)drillTick=setInterval(()=>{if(!drill||drill.done)return;let sec=Math.ceil((drill.deadline-Date.now())/1000);if(sec<=0)return gradeDrill();let clockEl=$('#drillTime');if(clockEl)clockEl.textContent=clock(sec)},250)
}
function gradeDrill(){
 if(!drill||drill.done)return;clearInterval(drillTick);drill.done=true;let score=0;
 drill.entries.forEach(({q,id},i)=>{if(remember(q,drill.answers[i],id))score++});
 drill.score=score;let result={date:today(),type:'Quiz',title:drill.review?'Mistake review':'Five-minute sprint',score,total:drill.entries.length};
 state.history.push(result);studyData().rounds.unshift(result);studyData().rounds.length=Math.min(30,studyData().rounds.length);
 if(drill.answers.some(x=>Number.isInteger(x)))recordStudy('Quiz');save();if(page==='Daily sprint')render();else toast('Sprint finished. Open Daily sprint to review.')
}
function feedbackRows(entries,answers){return entries.map(({q},i)=>'<div class="card"><span class="tag '+(answers[i]===q[3]?'':'pending')+'">'+(answers[i]===q[3]?'Correct':answers[i]==null?'Unanswered':'Review')+'</span><h3>'+esc(q[1])+'</h3><p>Your answer · '+esc(q[2][answers[i]]??'Skipped')+'</p><div class="feedback"><b>'+esc(q[2][q[3]])+'</b><br>'+esc(q[4])+'</div></div>').join('')}
function drillPage(){
 const d=drill;if(!d)return title('Daily sprint','Three aptitude questions and two from your role in five minutes.')+studyPanel();
 if(d.done)return title(d.score+' of '+d.entries.length+' correct','Review the explanations below. Missed questions are saved for practice.','<button onclick="endDrill();go(\'Mistake review\')">Open review list</button>')+'<div class="stack">'+feedbackRows(d.entries,d.answers)+'</div><button style="margin-top:18px" onclick="startDrill()">New sprint</button>';
 const i=d.index,q=d.entries[i].q;
 return title(d.review?'Mistake review':'Five-minute sprint','Question '+(i+1)+' of '+d.entries.length,d.review?'':'<b class="countdown" id="drillTime">'+clock(Math.max(0,Math.ceil((d.deadline-Date.now())/1000)))+'</b>')+
 '<div class="quiz card"><div class="meter"><i style="width:'+100*(i+1)/d.entries.length+'%"></i></div><div class="chiprow"><span class="tag">'+esc(q[0])+'</span></div><h2 style="font-size:24px">'+esc(q[1])+'</h2>'+q[2].map((v,n)=>'<button class="option '+(d.answers[i]===n?'selected':'')+'" onclick="drill.answers['+i+']='+n+';render()">'+String.fromCharCode(65+n)+'. '+esc(v)+'</button>').join('')+'<div class="split"><button class="ghost" '+(i===0?'disabled':'')+' onclick="drill.index--;render()">Previous</button><button onclick="'+(i===d.entries.length-1?'gradeDrill()':'drill.index++;render()')+'">'+(i===d.entries.length-1?'Submit answers':'Next question')+'</button></div></div>'
}
function mistakePage(){
 let list=ownKeys(),due=list.filter(([,e])=>e.due<=today()).length;
 return title('Mistake review',due+' due today · '+list.length+' saved. Answer correctly today, tomorrow and three days later to clear an item.',due?'<button onclick="startDrill(true)">Review due questions</button>':btn('Daily sprint','Daily sprint'))+
 '<div class="stack">'+(list.map(([id,e])=>'<div class="card"><div class="split"><span class="tag">'+esc(e.q[0])+'</span><span class="muted">'+(e.due<=today()?'Due now':'Due '+esc(e.due))+' · '+e.stage+'/3 reviews</span></div><h3>'+esc(e.q[1])+'</h3><details><summary>See answer and explanation</summary><p>Last missed answer · '+esc(e.q[2][e.choice]??'Skipped')+'</p><div class="feedback">'+esc(e.q[2][e.q[3]])+' · '+esc(e.q[4])+'</div></details></div>').join('')||'<div class="card"><h3>Your review list is clear</h3><p>Missed quiz, assessment and sprint questions will appear here automatically.</p><button onclick="startDrill()">Try a five-minute sprint</button></div>')+'</div>'
}
const studyCheck=checkAnswer;checkAnswer=function(){if(quiz.checked||quiz.choice===null)return;remember(quiz.q[quiz.i],quiz.choice);recordStudy(quiz.cat==='Role'?'Role':'Quiz');save();studyCheck()};
const studyExam=finishExam;finishExam=function(){if(quiz.done)return;quiz.q.forEach((q,i)=>remember(q,quiz.answers[i]));if(quiz.answers.some(x=>Number.isInteger(x)))recordStudy('Quiz');studyExam()};
const studyExamPage=timedExam;timedExam=function(){return studyExamPage()+(quiz.done?'<div class="stack" style="margin-top:20px">'+feedbackRows(quiz.q.map(q=>({q})),quiz.answers)+'</div>':'')};
function calendarData(){return [...studyData().events.map((x,i)=>({...x,idx:i})),...state.jobs.filter(j=>j.date&&!['Rejected','Offer'].includes(j.status)).map(j=>({company:j.c,label:j.r+' · Application deadline',date:j.date}))].sort((a,b)=>a.date.localeCompare(b.date))}
function dayLabel(date){let n=Math.round((Date.parse(date)-Date.parse(today()))/86400000);return n<0?'Past':n===0?'Today':n===1?'Tomorrow':'In '+n+' days'}
function eventLine(e,i){return '<div class="event-line"><div><b>'+esc(e.company)+'</b><p>'+esc(e.label)+' · '+esc(e.date)+'</p></div><div class="event-actions"><span class="tag">'+dayLabel(e.date)+'</span><button class="ghost small" onclick="exportDay('+i+')">Calendar file</button>'+(e.idx!=null?'<button class="ghost small" onclick="studyData().events.splice('+e.idx+',1);save();render()">Remove</button>':btn('Edit application','Application tracker','ghost small'))+'</div></div>'}
function calendarPage(){let days=calendarData();return title('Placement calendar','Track interviews, assessments and application deadlines together.')+
 '<form class="card formgrid" onsubmit="addDay(event)"><label class="field">Employer<input id="employer" required maxlength="90" placeholder="Company name"></label><label class="field">Round<select id="eventRound"><option>Online assessment</option><option>Technical interview</option><option>HR interview</option><option>Group discussion</option><option>Case interview</option><option>Application deadline</option><option>Campus drive</option></select></label><label class="field">Date<input required id="eventDate" type="date" min="'+today()+'"></label><button style="align-self:end">Add to calendar</button></form><div class="card" style="margin-top:20px"><h3>Upcoming</h3>'+ (days.map((e,i)=>e.date>=today()?eventLine(e,i):'').join('')||'<p>No upcoming events. Application deadlines appear here automatically.</p>')+'</div>'+(days.some(e=>e.date<today())?'<details class="card"><summary>Past dates</summary>'+days.map((e,i)=>e.date<today()?eventLine(e,i):'').join('')+'</details>':'')}
function addDay(e){e.preventDefault();let company=$('#employer').value.trim();if(!company)return toast('Enter an employer name.');studyData().events.push({company,date:$('#eventDate').value,label:$('#eventRound').value});save();render()}
function exportDay(i){
 const e=calendarData()[i];const clean=s=>s.replace(/[\r\n]/g,' ').replace(/[\\;,]/g,c=>'\\'+c);
 const stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 let data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Nokri Lagegi//Placement Calendar//EN','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@nokri-lagegi','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+e.date.replaceAll('-',''),'DTEND;VALUE=DATE:'+shiftDay(1,e.date).replaceAll('-',''),'SUMMARY:'+clean(e.company+' - '+e.label),'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:Placement reminder','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/calendar'}));a.download='placement-'+e.date+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
const oldTaskList=tasks;
tasks=function(){
 let list=oldTaskList(),mins=Number(state.minutes)||60;
 const lengths=[Math.round(mins*.25),Math.round(mins/3),Math.round(mins*.25)];lengths.push(mins-lengths.reduce((a,b)=>a+b,0));
 let early=['1st year','2nd year'].includes(state.year)&&!['MBA','M.Tech'].includes(state.degree);
 list[0]=['Complete today’s five-minute sprint','Daily sprint'];
 if(early)list[2]=['Practise a project introduction','Speaking test'];
 if(group()==='Business'||group()==='Finance')list[2]=['Practise a business case','Mock interviews'];
 if(state.role==='Software Developer'||state.role==='Web Developer'){
 const pool=coding.map((p,i)=>({p,i})).filter(({p,i})=>!p.locked&&!state.solved.includes(i)&&(!early||p.lvl==='Easy')&&!p.variant);
 let choice=pool[Math.floor(Date.parse(today())/86400000)%pool.length];
 if(choice)list[1]=['Solve '+choice.p.t,'Daily challenge']
 }else list[1]=['Revise '+roleSkills()[Math.floor(Date.parse(today())/86400000)%roleSkills().length],'Role practice'];
 let soon=calendarData().find(e=>e.date>=today()&&e.date<=shiftDay(7));
 if(soon)list[3]=['Prepare for '+esc(soon.company),'Company prep'];
 list[0][0]='Sprint and aptitude review';
 return list.map((t,i)=>[t[0],t[1],lengths[i]+' min'])
};
const studyGo=go;go=function(p){
 if(page==='Speaking test'&&p!==page)stopSpeaking();
 if(p==='Daily challenge'){let t=tasks()[1][0];codeIdx=Math.max(0,coding.findIndex(x=>'Solve '+x.t===t));p='Coding lab'}
 if(p==='Company prep'&&page==='Dashboard'){let e=calendarData().find(x=>x.date>=today()&&x.date<=shiftDay(7));if(e){selectedPack=companies.find(c=>c.toLowerCase()===e.company.toLowerCase())||null;companyFilter=''}}
 if(p==='Daily sprint'&&!drill){startDrill();return}
 studyGo(p)
};
function studyPanel(){
 const due=ownKeys().filter(([,e])=>e.due<=today()).length,next=calendarData().find(e=>e.date>=today()),last=studyData().rounds[0];
 let week=Array.from({length:7},(_,i)=>shiftDay(i-6));
 return '<div class="study-grid"><section class="sprint-card"><div class="split"><span class="sprint-label">Daily sprint</span><span class="sprint-time">5 min</span></div><h2>Ready for five questions?</h2><p>Three aptitude questions and two for your '+esc(state.role)+' track.</p><div class="sprint-foot"><button class="lime" onclick="'+(drill?'go(\'Daily sprint\')':'startDrill()')+'">'+(drill?(drill.done?'See results':'Resume sprint'):'Start sprint')+'</button>'+(last?'<span>Last score · '+last.score+'/'+last.total+'</span>':'')+'</div></section><section class="card rhythm"><div class="split"><h3>'+streak()+'-day streak</h3><span class="muted">Last 7 days</span></div><div class="week">'+week.map(d=>'<div class="'+(activeDay(d)?'studied ':'')+(d===today()?'now':'')+'"><span>'+new Date(d+'T12:00:00Z').toLocaleDateString('en-IN',{weekday:'short',timeZone:'Asia/Kolkata'})+'</span><b>'+ (activeDay(d)?'✓':Number(d.slice(-2)))+'</b></div>').join('')+'</div><button class="review-link" onclick="go(\'Mistake review\')"><span>Mistake review</span><span class="tag">'+due+' due</span></button></section></div><button class="calendar-strip" onclick="go(\'Placement calendar\')"><span><b>'+(next?esc(next.company)+' · '+esc(next.label):'When is your next placement round?')+'</b><small>'+(next?esc(next.date)+' · '+dayLabel(next.date):'Add interviews and assessment dates to your placement calendar.')+'</small></span><strong>'+(next?'View calendar':'Add date')+'</strong></button>'
}
const formerDashboard=dashboard;
dashboard=function(){let html=formerDashboard();return html.slice(0,html.indexOf('<div class="banner"'))+studyPanel()+html.slice(html.indexOf('<div class="stats"'))};
const formerProgress=progress;progress=function(){return formerProgress().replace('Your activity recorded on this device.','Your completed quizzes, sprints and practice sessions.').replace('Activity history','Activity history')+'<div class="card"><h3>Latest sprint results</h3>'+ (studyData().rounds.slice(0,8).map(x=>'<div class="task"><span class="muted">'+esc(x.date)+'</span><label>'+esc(x.title)+'</label><b>'+Number(x.score)+' / '+Number(x.total)+'</b></div>').join('')||'<p>Take your first sprint to see your results here.</p>')+'</div>'};
Object.assign(icons,{'Daily sprint':'◷','Mistake review':'↻','Placement calendar':'▦'});
sections[0][1].splice(1,0,'Daily sprint','Mistake review','Placement calendar');
const priorStudyRender=render;
render=function(){
 const views={'Daily sprint':drillPage,'Mistake review':mistakePage,'Placement calendar':calendarPage};
 if(views[page])$('#app').innerHTML=shell(views[page]())+modalHTML();else priorStudyRender();
 const avatar=$('.avatar');if(avatar){avatar.onclick=()=>showAccount('login');avatar.setAttribute('aria-label','My account')}
 const side=$('#side');if(side){const active=side.querySelector('.active');if(active&&active.offsetTop>side.clientHeight-70)side.scrollTop=active.offsetTop-side.clientHeight/2}
};
const oldLanding=landing;landing=function(){let html=oldLanding();return html.replace('Make today count.','Your five-minute sprint').replace('Software developer · daily preparation','Software development · sample study plan').replace('Prepare for the job you deserve. Build skills, practise interviews and stay on track with a personalized placement preparation platform.','Choose your degree and target role. Try a five-minute quiz, revisit missed questions and track your next interview.').replace('DSA practice','Daily sprint').replace('Arrays &amp; hashing','Aptitude &amp; role practice').replace('Resume review','Mistake review').replace('Target your next role','Revisit missed questions').replace('<div class="cover">','<div class="quick-entry"><div><h3>Try a five-minute placement quiz</h3><p>Get explanations for every answer. No registration required.</p></div><button onclick="startDrill()">Try the sprint</button></div><div class="cover">')};
render();
const hasPro=document.documentElement.dataset.tier==='pro';
const gated=new Set(['Company prep','Speaking test','Assessments','Question bank','Communication lab','External problems','Resume checker','Weekly test']);
function lockMark(){return '<i aria-label="Premium only" class="prolock"></i>'}
function lockScreen(label){
 const request=account.registered?(state.proInterest?'<p class="feedback">Saved your interest. No charge has been made.</p>':'<button onclick="state.proInterest=true;save();render()">Register interest</button>'):'<button onclick="showAccount(\'register\')">Create a free account</button>';
 return '<section class="card premium-panel"><span class="tag">'+lockMark()+' Placement Pro</span><h2>'+esc(label)+'</h2><p>Unlock 56 advanced portfolio projects, worked interview cases, the full question bank, weekly assessments, speaking tests, company packs and resume checks.</p><div class="price">₹499 <span>/ month</span></div><p>Checkout is coming soon. Registering interest does not start a subscription.</p><div class="actions">'+request+btn('Continue free','Dashboard','ghost')+'</div></section>'
}
let gateLabel='Upgrade to Placement Pro';
function gate(label){gateLabel=label;page='Premium';modal='';render();window.scrollTo(0,0)}
showUpgrade=()=>gate('Get Placement Pro');
pricing=function(){return '<div class="pricing"><div class="card pricecard"><h3>Free</h3><div class="price">₹0</div><ul><li>56 career paths, 168 skill lessons and 224 quiz questions</li><li>Daily sprint and 3-question daily test</li><li>4 coding problems and 10 aptitude questions</li><li>Resume builder and PDF export</li><li>HR interview, calendar and mistake review</li></ul>'+btn('Open dashboard','Dashboard','ghost')+'</div><div class="card pricecard pro"><h3>Placement Pro</h3><div class="price">₹499 <span>/month</span></div><ul><li>56 interview cases with worked answers and 56 advanced portfolio projects</li><li>All 1,029 coding exercises</li><li>Daily 10 and weekly 25-question tests</li><li>Company prep and interview rounds</li><li>Speaking tests and resume feedback</li></ul>'+(hasPro?btn('Premium active','Dashboard','lime'):'<button class="lime" onclick="showUpgrade()">Explore Premium</button><p style="margin-top:10px">Paid checkout is not active yet.</p>')+'</div></div>'}
const tierGo=go;go=function(p){if(!hasPro&&gated.has(p))return gate(p);tierGo(p)};
const tierRows=dsaRows;dsaRows=function(){return hasPro?tierRows():tierRows().replace(/onclick="dsaDetail=(\d+);render\(\)"><b>/g,(m,n)=>Number(n)<4?m:'onclick="gate(\'Premium coding exercise\')"><b>'+lockMark()+' ')};
const tierInterview=startInterview;startInterview=function(kind){if(!hasPro&&kind!=='HR')return gate(kind+' interview');tierInterview(kind)};
const tierShell=shell;shell=function(body){
 let html=tierShell(body);
 for(let name of gated)if(!hasPro)html=html.replace('>'+name+'</button>','>'+name+' '+lockMark()+'</button>');
 if(hasPro)html=html.replace('Plan your next career move for ₹499/month.','All practice tools unlocked.').replace('View plans','Manage plan');
 return html
};
const tierTask=tasks;tasks=function(){
 let list=tierTask();if(!hasPro){
 if(list[1][1]==='Daily challenge'&&coding.findIndex(x=>'Solve '+x.t===list[1][0])>=4)list[1]=['Practise a coding exercise','DSA library',list[1][2]];
 if(list[2][1]==='Speaking test'||list[2][0].includes('business case'))list[2]=['Practise your HR interview','Mock interviews',list[2][2]];
 list[3]=['Update your resume','Resume builder',list[3][2]]
 }return list
};
const tierRender=render;render=function(){
 if(page==='Premium'||(!hasPro&&(gated.has(page)||(page==='Coding lab'&&codeIdx>=4)||(page==='DSA library'&&dsaDetail>=4)))){
 $('#app').innerHTML=shell(lockScreen(page==='Premium'?gateLabel:page));return
 }
 tierRender();
 if(!hasPro&&page==='Mock interviews'&&!interview){for(const b of document.querySelectorAll('.grid button'))if(!b.getAttribute('onclick')?.includes("'HR'"))b.innerHTML=lockMark()+' Unlock round'}
 if(!hasPro&&page==='Dashboard')for(const b of document.querySelectorAll('.grid button'))if([...gated].some(n=>b.getAttribute('onclick')?.includes("'"+n+"'")))b.innerHTML=lockMark()+' Premium';
 const label=$('.barright .tag');if(label)label.textContent=hasPro?'Premium':'Free plan'
};
render();
