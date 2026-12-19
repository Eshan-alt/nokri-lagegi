const plans={'Beginner':90,'Intermediate':60,'Expert':30};
function plan(){let s=studyData();if(!s.course){s.course={start:today(),days:90,level:'Beginner',done:{}};save()}return s.course}
function courseDay(){return Math.min(plan().days,Math.max(1,1+Math.round((Date.parse(today())-Date.parse(plan().start))/86400000)))}
let inspectDay=0;
function stages(){
 let r=state.role, skills=roleSkills(),p=plan();
 let focus=group()==='Software'?'Coding lab':group()==='Business'?'Mock interviews':'Role practice';
 let units=group()==='Software'?['arrays and maps','strings and windows','tree traversal','dynamic programming']:skills;
 let end=state.year==='Graduate'?'off-campus applications':'campus applications';
 let targets=[
 ['Foundations',['Set your '+r+' target','Build a one-page resume','Take a baseline test','Prepare your introduction'],['Profile','Resume builder','Daily test','Mock interviews']],
 ['Core skills',skills,['Role practice','Daily test','Role practice',focus]],
 ['Applied practice',units.map(t=>'Practise '+t),[focus,'Role practice',focus,'Daily sprint']],
 ['Interview preparation',['Explain your strongest project','Prepare a teamwork story','Review common mistakes','Rehearse an interview'],['Resume builder','Mock interviews','Mistake review','Mock interviews']],
 ['Placement rounds',['Prepare '+end,'Schedule your next round','Take a timed test','Revise difficult topics'],['Application tracker','Placement calendar','Daily test','Mistake review']]
 ];
 if(state.degree==='MBA')targets[2]=['Business cases',['Estimate the market for a campus café','Explain a profit decline','Pick launch metrics for a product','Present your recommendation'],['Study workspace','Study workspace','Role practice','Mock interviews']];
 if(state.degree==='M.Tech')targets[2]=['Research and projects',['Describe your research question','Compare baselines and evidence','Explain one failed experiment','Summarise your project impact'],['Study workspace','Study workspace','Mock interviews','Resume builder']];
 let weights={Beginner:[20,30,25,15,10],Intermediate:[10,25,30,20,15],Expert:[5,15,30,30,20]}[p.level];
 let used=0;return targets.map(([name,items,tools],i)=>{let start=used+1;used=i===4?p.days:Math.max(start,Math.min(p.days-(4-i),Math.round(weights.slice(0,i+1).reduce((a,b)=>a+b,0)*p.days/100)));return {name,start,end:used,items,tools}})
}
function unitFor(n){let u=stages().find(x=>x.end>=n),i=(n-u.start)%4;return {...u,topic:u.items[i],tool:u.tools[i]}}
function courseSettings(){
 let p=plan();return '<form class="card course-settings" onsubmit="updateCourse(event)"><label class="field">Preparation level<select id="skillLevel" onchange="setDays(plans[this.value])">'+Object.keys(plans).map(k=>'<option '+(p.level===k?'selected':'')+'>'+k+'</option>').join('')+'</select></label><label class="field">Duration in days<input id="duration" required min="7" max="365" type="number" value="'+p.days+'" onchange="setDays(this.value)"></label><label class="field">Finish by<input id="courseEnd" type="date" required min="'+shiftDay(6)+'" max="'+shiftDay(364)+'" value="'+shiftDay(p.days-1,p.start)+'" onchange="document.getElementById(\'duration\').value=1+Math.round((Date.parse(this.value)-Date.parse(today()))/86400000)"></label><button>Apply plan</button></form><p class="muted" style="margin:10px 0 20px">Applying a new plan starts day 1 today. Your previous plan’s completed-day count is saved.</p>'
}
function setDays(days){if(+days>=7&&+days<=365)$('#courseEnd').value=shiftDay(+days-1);$('#duration').value=days}
function updateCourse(e){e.preventDefault();let p=plan(),n=+$('#duration').value;if(!Number.isInteger(n)||n<7||n>365)return;let s=studyData();if(Object.keys(p.done).length){(s.oldCourses??=[]).push({level:p.level,start:p.start,days:p.days,completed:Object.keys(p.done).length});s.oldCourses=s.oldCourses.slice(-10)}s.course={start:today(),days:n,level:$('#skillLevel').value,done:{}};inspectDay=0;save();render();toast('Your new course is ready.')}
function courseCard(n){
 const p=plan(),u=unitFor(n),done=Object.keys(p.done).length;let time=+state.minutes||60;
 return '<div class="card course-focus"><div class="split"><span class="tag">'+esc(p.level)+' · Day '+n+' of '+p.days+'</span><span class="muted">'+done+' days completed</span></div><div class="meter" style="margin:18px 0"><i style="width:'+100*done/p.days+'%"></i></div><h2>'+esc(u.topic)+'</h2><p>'+esc(u.name)+' · '+shiftDay(n-1,p.start)+' · '+time+' min</p><div class="task"><label>Warm up · 5 min</label>'+btn('Daily sprint','Daily sprint','soft small')+'</div><div class="task"><label>'+esc(u.topic)+' · '+(time-15)+' min</label>'+btn('Start activity',u.tool,'soft small')+'</div><div class="task"><label>Review your errors and write one takeaway · 10 min</label>'+btn('Review','Mistake review','soft small')+'</div><div class="split"><button onclick="completeDay('+n+')">'+(p.done[n]?'Undo completion':'Mark day complete')+'</button><button class="ghost small" onclick="inspectDay=0;render()">Today</button></div></div>'
}
function completeDay(n){let p=plan();if(p.done[n])delete p.done[n];else {p.done[n]=today();recordStudy('Course')}save();render()}
roadmap=function(){
 const p=plan(),n=inspectDay&&inspectDay<=p.days?inspectDay:courseDay();
 return (studyData().oldCourses?.length?'<details class="card"><summary>Previous plans</summary>'+studyData().oldCourses.map(x=>'<p>'+esc(x.start)+' · '+esc(x.level)+' · '+Number(x.completed)+' of '+Number(x.days)+' days completed</p>').join('')+'</details>':'')+title(p.days+'-day placement course',esc(state.degree)+' · '+esc(state.year||'3rd year')+' · '+esc(state.role),btn('Edit profile','Profile','ghost small'))+courseSettings()+'<div class="cols">'+courseCard(n)+'<div class="card"><h3>Course timeline</h3>'+stages().map(u=>'<button class="unit '+(n>=u.start&&n<=u.end?'chosen':'')+'" onclick="inspectDay='+u.start+';render()">'+u.name+'<small>Days '+u.start+'–'+u.end+'</small></button>').join('')+'</div></div><div class="card"><h3>Choose a study day</h3><div class="choose-day">'+Array.from({length:p.days},(_,i)=>'<button class="'+(p.done[i+1]?'checked ':'')+(n===i+1?'chosen':'')+'" onclick="inspectDay='+(i+1)+';render();document.querySelector(\'.course-focus\').scrollIntoView({block:\'center\'})">'+(i+1)+'</button>').join('')+'</div></div>'+yearGuide()+(studyData().oldCourses?.length?'<div class="card"><h3>Previous plans</h3>'+studyData().oldCourses.map(x=>'<p>'+esc(x.start)+' · '+esc(x.level)+' · '+Number(x.completed)+' of '+Number(x.days)+' days</p>').join('')+'</div>':'')
};
const courseDashboard=dashboard;dashboard=function(){let p=plan(),n=courseDay();return courseDashboard().replace('<div class="study-grid">','<button class="calendar-strip course-banner" onclick="inspectDay=0;go(\'Daily roadmap\')"><span><b>'+esc(unitFor(n).topic)+'</b><small>'+esc(p.level)+' · Day '+n+' of '+p.days+' · '+esc(state.role)+'</small></span><strong>View course</strong></button><div class="study-grid">')};
const resumeFields=[['name','Name'],['contact','Email, phone and city'],['links','Portfolio and professional links'],['summary','Profile summary'],['education','Education'],['skills','Skills'],['experience','Internships and experience'],['projects','Projects'],['awards','Certifications and achievements']];
function resumeRecord(){return studyData().resume??={name:state.name==='Student'?'':state.name,contact:account.email||'',theme:'Classic'}}
function printResume(){const r=resumeRecord();return '<article class="paper '+(r.theme==='Modern'?'modern':'')+'"><h1>'+esc(r.name||'Your name')+'</h1><p>'+esc(r.contact)+'</p><p>'+esc(r.links)+'</p>'+resumeFields.slice(3).filter(([k])=>r[k]).map(([k,t])=>'<section><h3>'+t+'</h3><p>'+esc(r[k])+'</p></section>').join('')+'</article>'}
function updateResume(k,v){resumeRecord()[k]=v;$('#paper').innerHTML=printResume();$('#draftStatus').textContent='Draft updated';clearTimeout(updateResume.wait);updateResume.wait=setTimeout(save,600)}
function resumeBuilder(){let r=resumeRecord();return title('Resume builder','Edit your draft, review the layout and choose Save as PDF in the print dialog.')+'<div class="builder"><div class="card stack"><div class="split"><span class="tag" id="draftStatus">Editable draft</span><button class="ghost small" onclick="save();toast(\'Saved on this device.\')">Save draft</button></div><p>Signed-in profiles sync drafts to their account. Guest drafts stay in this browser.</p>'+resumeFields.map(([k,t],i)=>'<label class="field">'+t+(i<3?'<input maxlength="260" oninput="updateResume(\''+k+'\',this.value)" value="'+esc(r[k])+'">':'<textarea maxlength="2500" rows="4" oninput="updateResume(\''+k+'\',this.value)">'+esc(r[k])+'</textarea>')+'</label>').join('')+'<p>Start each project or work entry with an action you took and the result you can support.</p><a href="https://careerservices.fas.harvard.edu/resources/create-a-strong-resume/" target="_blank" rel="noopener">Harvard resume guide</a></div><div class="paper-wrap"><div class="split"><select style="width:auto" aria-label="Resume design" onchange="updateResume(\'theme\',this.value)"><option>Classic</option><option '+(r.theme==='Modern'?'selected':'')+'>Modern</option></select><button onclick="save();document.body.classList.add(\'printing\');window.print()">Print / Save PDF</button><button class="ghost" onclick="resumeToCheck()">Check resume</button></div><div id="paper">'+printResume()+'</div></div></div>'}
function resumeToCheck(){lastResume=resumeFields.map(([k,t])=>resumeRecord()[k]?t+'\n'+resumeRecord()[k]:'').join('\n');go('Resume checker')}
function periodKey(weekly){return weekly?shiftDay(-((new Date(today()+'T12:00:00Z').getUTCDay()+6)%7)):today()}
function uniqueQ(id){
 const n=Math.floor(id/10)+1,a=5+n%13,b=2+n%7,c=n+20;
 const patterns=[
 ['Quantitative','A team finishes '+(a*c)+' tickets in '+a+' days at a constant rate. How many per day?',c,'Divide completed tickets by the number of days.'],
 ['Reasoning','Continue the sequence '+[0,1,2,3].map(j=>c+j*b).join(', ')+', …',c+4*b,'The common difference is '+b+'.'],
 ['Quantitative','A sum of ₹'+(c*5)+' is divided in a 2 to 3 ratio. What is the smaller share in rupees?',c*2,'The smaller share is two fifths of the total.'],
 ['Data interpretation','A survey has '+(c*10)+' responses. If 30% preferred online classes, how many preferred them?',c*3,'Multiply the total by 0.30.'],
 ['Reasoning','From the front, Ravi is number '+c+' in a line of '+(c+a*3)+' people. What is his position from the back?',a*3+1,'Subtract the front position from the total and add one.'],
 ['Quantitative','An item costs ₹'+c*10+' before a 20% discount. What is its final price in rupees?',8*c,'The customer pays four fifths of the listed price.'],
 ['Quantitative','A bus travels '+c*2+' km at 40 km/h. How many minutes does the trip take?',3*c,'Divide the distance by 40, then multiply by 60.'],
 ['Data interpretation','Five students average '+c+' marks. Four of them score '+(c-1)+' each. What did the fifth score?',c+4,'Subtract the other four marks from five times the average.'],
 ['Reasoning','What is the smallest multiple of '+a+' greater than '+(a*c+1)+'?',a*(c+1),'Go up to the next whole multiple.'],
 ['Quantitative','An event has '+c*b+' seats, in rows of '+b+'. After adding 3 rows, how many rows are there?',c+3,'Divide seats by row size before adding three.']
 ];let [t,q,x,h]=patterns[id%10],ops=[x,x+1,x+b+2,x-1].map(String);let k=(id*7+n)%4;ops=ops.slice(k).concat(ops.slice(0,k));return [t,q,ops,ops.indexOf(String(x)),h+' The answer is '+x+'.']
}
function testData(){return studyData().tests??={}}
let scheduleHandle;
function getTest(weekly){
 const key=(weekly?'W':'D')+periodKey(weekly),all=testData();
 if(!all[key]){
 const dateIndex=Math.floor(Date.parse(periodKey(weekly))/86400000)-19000;
 const start=weekly?500000+Math.floor(dateIndex/7)*30:dateIndex*10;
 all[key]={start,count:weekly?25:hasPro?10:3,answers:[],date:periodKey(weekly),weekly};
 for(let k of Object.keys(all))if(all[k].date<shiftDay(-90))delete all[k];save()
 }return all[key]
}
function schedulePage(weekly){
 const d=getTest(weekly),label=weekly?'Weekly test':'Daily test',items=Array.from({length:d.count},(_,i)=>({q:uniqueQ(d.start+i)}));
 let header=title(label,(weekly?'Week beginning ':'')+d.date+' · '+d.count+' questions · '+d.count+' minutes')+(hasPro&&!d.end||hasPro&&d.done?webPick(weekly):'');
 if(d.done)return header+'<div class="card"><h2>'+d.score+' / '+d.count+'</h2><p>This set is complete. A new set opens '+(weekly?'on Monday':'tomorrow')+' at midnight IST.</p>'+btn('Mistake review','Mistake review','soft')+'</div><div class="stack">'+feedbackRows(items,d.answers)+'</div>';
 if(!d.end)return header+'<div class="card quiz"><h3>Quantitative aptitude, reasoning and data interpretation</h3><p>One attempt per period. The timer keeps running after you leave. Each set uses new values from recurring question patterns. Your period resets at midnight IST '+(weekly?'on Monday.':'each day.')+'</p><button onclick="beginScheduled('+weekly+')">Start test</button></div>';
 if(Date.now()>=d.end){scoreScheduled(d);return schedulePage(weekly)}
 const i=d.i||0,q=items[i].q;
 clearInterval(scheduleHandle);scheduleHandle=setInterval(()=>{if(page!==label){clearInterval(scheduleHandle);return}if(Date.now()>=d.end||d.date!==periodKey(weekly)){clearInterval(scheduleHandle);scoreScheduled(d);render()}else if($('#testTime'))$('#testTime').textContent=clock(Math.ceil((d.end-Date.now())/1000))},500);
 return header+'<div class="quiz card"><div class="split"><span class="tag">'+q[0]+' · '+(i+1)+' / '+d.count+'</span><b id="testTime">'+clock(Math.ceil((d.end-Date.now())/1000))+'</b></div><h3>'+esc(q[1])+'</h3>'+q[2].map((a,j)=>'<button class="option '+(d.answers[i]===j?'selected':'')+'" onclick="testAction('+weekly+',\'pick\','+j+')">'+esc(a)+'</button>').join('')+'<div class="split"><button class="ghost" '+(i?'':'disabled')+' onclick="testAction('+weekly+',\'back\')">Previous</button><button onclick="testAction('+weekly+',\'next\')">'+(i===d.count-1?'Submit test':'Next')+'</button></div></div>'
}
function beginScheduled(w){let d=getTest(w);d.end=Date.now()+d.count*60000;save();render()}
function testAction(w,k,v){let d=getTest(w);d.i??=0;if(d.done||!d.end)return;if(Date.now()>=d.end)scoreScheduled(d);else if(k==='pick')d.answers[d.i]=v;else if(k==='back')d.i=Math.max(0,d.i-1);else if(d.i===d.count-1)scoreScheduled(d);else d.i++;save();render()}
function scoreScheduled(d){if(d.done)return;d.done=true;d.score=0;for(let i=0;i<d.count;i++){let id=d.start+i;if(remember(uniqueQ(id),d.answers[i],'test'+id))d.score++}state.history.push({type:'Quiz',title:d.weekly?'Weekly test':'Daily test',score:d.score,total:d.count,date:today()});recordStudy('Quiz');save()}
Object.assign(icons,{'Daily test':'◷','Weekly test':'▥','Resume builder':'▤','Career tools':'▦'});
sections[0][1].splice(2,0,'Daily test','Weekly test');sections[1][1].unshift('Resume builder','Career tools');
const courseRender=render;
render=function(){
 const pages={'Daily test':()=>schedulePage(false),'Weekly test':()=>schedulePage(true),'Resume builder':resumeBuilder,'Career tools':()=>careerTools()};
 if(pages[page]&&(hasPro||!gated.has(page))){$('#app').innerHTML=shell(pages[page]())+modalHTML();return}
 courseRender()
};
render()
function webPick(weekly){
 const s=studyData(),id=(weekly?'w':'d')+periodKey(weekly),picked=s.picks?.[id];
 let links=picked?.map(x=>'<a class="resource-link" href="https://codeforces.com/problemset/problem/'+Number(x.contestId)+'/'+encodeURIComponent(x.index)+'" target="_blank" rel="noopener">'+esc(x.name)+' · '+Number(x.rating)+' ↗</a>').join('<br>');
 return '<details class="card" style="margin-bottom:16px"><summary>Optional Codeforces practice · '+(weekly?'3 problems':'1 problem')+'</summary><p>Separate from your timed score. Open and submit each problem on Codeforces.</p>'+(links||'<button class="soft" onclick="assignWeb('+weekly+')" '+(cfLoading?'disabled':'')+'>'+(cfLoading?'Loading…':'Find new problems')+'</button>')+(cfErr?'<p>'+esc(cfErr)+' <a href="https://codeforces.com/problemset" target="_blank" rel="noopener">Open Codeforces</a></p>':'')+'</details>'
}
async function assignWeb(weekly){
 if(!hasPro||cfLoading)return;
 if(!cfData.length)await fetchCF();
 const s=studyData(),id=(weekly?'w':'d')+periodKey(weekly),picks=s.picks??={};
 if(!cfData.length||picks[id]){render();document.querySelector('.content details')?.setAttribute('open','');return}
 const key=x=>x.contestId+'-'+x.index,used=new Set(Object.values(picks).flat().map(key)),limit={Beginner:1100,Intermediate:1600,Expert:2100}[plan().level];
 let candidates=cfData.filter(x=>!used.has(key(x))).sort((a,b)=>Math.abs(a.rating-limit)-Math.abs(b.rating-limit));
 if(candidates.length<(weekly?3:1)){toast('No fresh problems remain. Refresh the external catalog.');return}
 picks[id]=candidates.slice(0,weekly?3:1).map(({contestId,index,rating,name})=>({contestId,index,rating,name}));
 for(let k of Object.keys(picks))if(k.slice(1)<shiftDay(-365))delete picks[k];
 save();render();document.querySelector('.content details')?.setAttribute('open','')
}
