// Goal choice is a preference, independent of registration, degree and class year.
const goals=[
 {name:'Campus placements',subtitle:'Internships, first jobs and campus drives',icon:'M2 9l10-5 10 5-10 5z M6 12v5l6 3 6-3v-5M22 9v8',
 tasks:[
  ['Pick a target role and company','Profile'],['Practise aptitude and role questions','Daily sprint'],['Check internships and off-campus roles','Openings'],['Write a project example for your resume','Resume builder'],['Rehearse a 60-second introduction','Mock interviews'],['Build a work sample for your role','Career paths'],['Revise your missed questions','Mistake review'],['Complete a role assignment','Skill labs'],['Check deadlines and plan your week','Placement calendar'],['Take the daily test','Daily test'],['Follow up on an application','Application tracker'],['Solve one coding or business problem','Role practice'],['Update your study plan','Daily roadmap'],['Review your scores','My progress']
 ]},
 {name:'Government exams',subtitle:'SSC, banking, railways, UPSC and more',icon:'M3 9l9-6 9 6H3z M5 12v6m5-6v6m4-6v6m5-6v6M3 21h18',
 tasks:[
  ['Choose your exam and check the syllabus','Exam prep'],['Read an official notice','Exam notices'],['Take a mixed practice set','Practice sets'],['Save three current affairs notes','Daily news'],['Review mistakes without a timer','Mistake review'],['Check dates on the issuing portal','Exam prep'],['Complete one typing drill','Typing drill'],['Do a timed reasoning set','Practice sets'],['Review public recruitment categories','Government jobs'],['Try a daily GK quiz','General knowledge'],['Open a previous paper','Past papers'],['Calculate your score with negative marking','Score calculator'],['Add the next deadline to your calendar','Placement calendar'],['Repeat your weakest subject','Practice sets']
 ]},
 {name:'Switch jobs',subtitle:'Skill gaps, better applications and offers',icon:'M3 7h18v13H3z M8 7V4h8v3M3 11l9 3 9-3M12 12v4',
 tasks:[
  ['Compare your skills with a target role','Switch planner'],['Shortlist two openings','Openings'],['Rewrite one resume bullet with evidence','Resume builder'],['Plan a small work sample','Career paths'],['Rehearse why you are switching','Mock interviews'],['Calculate your available start date','Switch planner'],['Review the application pipeline','Application tracker'],['Prepare an interview story','Switch planner'],['Check relevant roles again','Openings'],['Compare two offers','Switch planner'],['Practise a job-specific assignment','Skill labs'],['Review the calendar for follow-ups','Placement calendar'],['Draft an outreach note','Career tools'],['Update your next-week priorities','Study workspace']
 ]}
]
const activeGoal=()=>Number.isInteger(studyData().goal)&&goals[studyData().goal]?studyData().goal:0
function selectGoal(n){
 if(!Number.isInteger(n)||!goals[n])return
 studyData().goal=n;save()
 go('My plan')
}
function goalMenu(){
 return `<div class="goal-menu" id="goals">${goals.map((g,i)=>`<button aria-pressed="${studyData().goal===i}" onclick="selectGoal(${i})"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${g.icon}"/></svg><span>${g.name}<small>${g.subtitle}</small></span></button>`).join('')}</div>`
}
const targetActions={
 'Openings':()=>openNews('Jobs'),'Exam notices':()=>openNews('Exams'),'Government jobs':()=>jobsHome(0),'Typing drill':()=>jobOpen(121),'General knowledge':()=>jobOpen(122),'Past papers':()=>jobOpen(42),'Score calculator':()=>jobOpen(120)
}
function openTask(target){
 if(Object.hasOwn(targetActions,target))targetActions[target]()
 else go(target)
}
function planTick(index){
 const d=studyData(),key=today(),entries=d.goalDays??={}
 const flags=entries[key]??=[0,0,0],n=activeGoal()
 flags[n]^=1<<index
 const days=Object.keys(entries).sort()
 while(days.length>90)delete entries[days.shift()]
 if(flags[n]&(1<<index))recordStudy('Plan')
 save();render()
}
function goalTasks(){
 const n=activeGoal(),goal=goals[n],items=goal.tasks
 const offset=Math.floor(Date.parse(today())/86400000)%items.length
 const skip=new Set([n===0&&state.profile?'Daily test':'',n===1?'Exam prep':'',n===2?'Switch planner':''])
 const pool=[...new Map(items.slice(1).filter(([,dest])=>!skip.has(dest)).map(item=>[item[1],item])).values()]
 const list=[items[0],pool[offset%pool.length],pool[(offset+5)%pool.length]]
 if(n===0&&state.profile)list[0]=['Review your recruitment checklist','College & first jobs']
 if(n===1&&studyData().examTarget!=null)list[0]=['Practise your selected exam topics','Exam prep']
 if(n===2&&studyData().switchPlan?.target)list[0]=['Work on a missing skill','Switch planner']
 return list
}
function actionList(){
 const n=activeGoal(),bits=studyData().goalDays?.[today()]?.[n]||0
 const complete=[1,2,4].filter(bit=>bits&bit).length
 return `<section class="card action-plan"><div class="split"><h3>Today’s plan</h3><span class="tag">${complete} of 3 done</span></div>
 <div class="meter"><i style="width:${complete*100/3}%"></i></div>
 ${goalTasks().map(([label,to],i)=>`<div class="task"><input type="checkbox" id="plan-${i}" ${bits&(1<<i)?'checked':''} onchange="planTick(${i})"><label for="plan-${i}">${esc(label)}</label><button class="soft small" onclick="openTask('${to}')">Open</button></div>`).join('')}
 ${complete===3?'<p>All three tasks completed. Your next set arrives tomorrow.</p>':''}</section>`
}
function myPlan(){
 const n=activeGoal()
 const links=[
  [['College & first jobs','College & first jobs'],['Plan your studies','Daily roadmap'],['Explore internships',49],['Freshers jobs',47],['Off-campus drives',48],['Build a resume','Resume builder'],['Interview practice','Mock interviews'],['Application tracker','Application tracker']],
  [['Exam planner','Exam prep'],['Practice sets','Practice sets'],['Exam notices','Exam notices'],['General knowledge',122],['Exam calendar',123],['Age calculator',115],['Negative marking',120],['Typing speed',121]],
  [['Switch planner','Switch planner'],['Find jobs','Openings'],['Work samples','Career paths'],['Interview prep','Mock interviews'],['Track applications','Application tracker'],['Update resume','Resume builder'],['Salary calculator',118],['Practice assignments','Skill labs']]
 ][n]
 if(n===0&&state.year==='Graduate'){
  links[2]=['Graduate openings',jobCatalog.findIndex(x=>x.name.startsWith('Graduate Jobs'))]
  links.push(['Reskilling after an exam gap',jobCatalog.findIndex(x=>x.name.startsWith('Govt Exam Gap'))])
 }
 return title('My plan','Choose a goal. You can switch at any time without losing progress.',btn('Edit profile','Profile','ghost small'))+goalMenu()+
 `<div class="target-panel">${actionList()}
 <div class="card"><h3>${goals[n].name}</h3><p>${goals[n].subtitle}</p><div class="plan-tools">${links.map(([v,g])=>jobBtn(v,typeof g==='number'?'jobOpen('+g+')':`openTask('${g}')`)).join('')}</div></div></div>
 ${newsStrip()}<div class="actions">${btn('Review mistakes','Mistake review','ghost')}${btn('See progress','My progress','ghost')}${btn('Upcoming deadlines','Placement calendar','ghost')}</div>`
}
const examChoices=[
 ['SSC CGL / CHSL',4,'ssc','Quantitative aptitude','English usage','Reasoning','General awareness'],
 ['Bank PO / Clerk',6,'bankexam','Data interpretation','English usage','Reasoning','Banking awareness'],
 ['Railway recruitment',5,'rail','Mathematics','General science','Reasoning','Current affairs'],
 ['UPSC Civil Services',9,'civilservice','Polity and history','Geography and economy','CSAT practice','Answer writing'],
 ['State PSC',10,'civilservice','State-specific current affairs','General studies','Language practice','Past papers'],
 ['Defence recruitment',8,'publicadmin','Check entry requirements','General knowledge','English usage','Physical test schedule'],
 ['Teaching & eligibility',11,'teach','Child development','Teaching methods','Language practice','Subject revision'],
 ['Engineering & PSU',12,'mechanical','Technical subjects','Numerical practice','General aptitude','Previous papers'],
 ['Insurance',7,'bankexam','Reasoning','Data interpretation','English','Financial awareness'],
 ['Court recruitment',13,'legal','Legal terminology','Language practice','Typing','Official notifications']
]
function examRecord(){
 const d=studyData(),v=d.examTarget
 const index=Number.isInteger(v)&&examChoices[v]?v:0
 const plans=d.examPlans??={}
 return {index,choice:examChoices[index],record:plans[index]??={checks:0,minutes:60}}
}
function examChange(n){
 if(!examChoices[n])return
 studyData().examTarget=n;save();render()
}
function setExamDate(e){
 e.preventDefault()
 const {index,record,choice}=examRecord(),date=$('#examDate').value
 if(date&&date<today())return toast('Choose today or a future date.')
 studyData().examTarget=index
 record.date=date;record.minutes=Number($('#examTime').value)
 const events=studyData().events.filter(x=>x.examIndex!==index)
 if(date)events.push({company:choice[0],label:'Exam target',date,examIndex:index})
 studyData().events=events
 save();render();toast(date?'Target saved to your calendar.':'Study time saved. Exam date cleared.')
}
function examPrep(){
 const {index,choice,record}=examRecord(),[name,link,path,...topics]=choice
 const days=record.date?Math.round((Date.parse(record.date)-Date.parse(today()))/86400000):null
 const focus=topics.filter((x,i)=>!(record.checks&(1<<i)))
 const perDay=record.minutes||60
 return title('Government exam planner','Build a revision schedule from your own exam date. Always confirm the syllabus and eligibility in the official notice.',jobBtn('Exam notices',"openNews('Exams')"))+
 `<div class="chiprow">${examChoices.map(([n],i)=>`<button class="chip ${index===i?'on':''}" onclick="examChange(${i})">${n}</button>`).join('')}</div>
 <div class="target-panel"><section class="card stack"><h3>${esc(name)}</h3>
 <p>${days==null?'Add your target date to start the countdown.':days<0?'Your target date has passed. Pick another date.':days===0?'Your target is today.':days+' days left · '+(days*perDay/60).toFixed(1)+' study hours before your exam'}</p>
 <form onsubmit="setExamDate(event)" class="stack"><label class="field">Target exam date<input type="date" id="examDate" min="${today()}" value="${esc(record.date||'')}"></label>
 <label class="field">Study minutes per day<select id="examTime">${[20,30,45,60,90,120,180,240].map(m=>`<option ${perDay===m?'selected':''}>${m}</option>`).join('')}</select></label>
 <button>Save schedule</button></form>${btn('View calendar','Placement calendar','ghost')}</section>
 <section class="card stack"><h3>Revision checklist</h3><p>Suggested topics for your plan. Check each item after revision.</p>
 ${topics.map((t,i)=>`<label class="goal-check"><input type="checkbox" ${record.checks&(1<<i)?'checked':''} onchange="examRecord().record.checks^=${1<<i};save();render()">${t}</label>`).join('')}
 <p>${focus.length?`Spend ${Math.floor(perDay*.6)} minutes on ${focus[0].toLowerCase()}, ${Math.floor(perDay*.25)} on questions and ${perDay-Math.floor(perDay*.6)-Math.floor(perDay*.25)} reviewing mistakes.`:'Checklist complete. Test yourself with a mixed set.'}</p>
 ${btn('Start practice','Practice sets')}${jobBtn('Open related lessons',`launchCareer('${path}')`)}</section></div>
 <section class="card"><h3>Official sources and exam tools</h3><div class="news-actions">${govSources[link].split(' ').map(s=>linkJob(s)).join('')}${jobBtn('Recruitment details',`jobOpen(${link})`)}${jobBtn('State vacancies','jobsHome(5)')}${jobBtn('Previous papers','jobOpen(42)')}${jobBtn('Check age','jobOpen(115)')}${jobBtn('Typing practice','jobOpen(121)')}${jobBtn('Current affairs',"openNews('Current affairs')")}</div></section>`
}
