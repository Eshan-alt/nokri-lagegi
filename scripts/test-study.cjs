const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const storage=new Map(),root={innerHTML:''};
const ctx=vm.createContext({document:{documentElement:{dataset:{tier:'pro'}},querySelectorAll:()=>[],querySelector:s=>s==='#app'?root:null},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},window:{scrollTo:()=>{}},console,assert,root,setTimeout:()=>0,clearTimeout(){},setInterval:()=>1,clearInterval(){},fetch:()=>new Promise(()=>{}),URLSearchParams});
for(let f of ['app','plus','bank','account','study','course','tools','labs','jobs','explore'])vm.runInContext(fs.readFileSync('web/'+f+'.js','utf8'),ctx,{filename:f});
vm.runInContext(`
for(const p of ['Landing','Dashboard','Mistake review','Placement calendar','Profile','Aptitude tests','Mock interviews','Coding lab','My progress','DSA library','Daily roadmap','Account','Reminders','Company prep']){page=p;render();assert.ok(root.innerHTML.length>150,p)}
for(let [degree,rs] of Object.entries(roles)){for(const role of rs){state.role=role;state.degree=degree;state.minutes='30';assert.equal(tasks().reduce((a,t)=>a+parseInt(t[2]),0),30);startDrill();assert.equal(drill.entries.length,5);assert.equal(new Set(drill.entries.map(x=>x.id)).size,5);assert.ok(drill.entries.every(x=>!x.id.endsWith('--1')));endDrill()}}
startDrill();drill.answers=drill.entries.map(x=>x.q[3]);drill.answers[0]=(drill.answers[0]+1)%4;gradeDrill();assert.equal(drill.score,4);assert.equal(ownKeys().length,1);assert.equal(streak(),1);
let baseline=today();for(const delta of [0,1,4]){today=()=>shiftDay(delta,baseline);startDrill(true);assert.equal(drill.entries.length,1);drill.answers=[drill.entries[0].q[3]];gradeDrill()}assert.equal(ownKeys().length,0);
state.jobs.push({c:'Example',r:'Analyst',status:'Applied',date:shiftDay(6)});studyData().events.push({date:shiftDay(1),company:'First',label:'Interview'});assert.equal(calendarData()[0].company,'First');assert.equal(dayLabel(shiftDay(1)),'Tomorrow');assert.equal(progressData().study.events.length,1);
startQuiz('Mixed');quiz.choice=(quiz.q[0][3]+1)%4;checkAnswer();assert.equal(ownKeys().length,1);quiz=null;page='Assessments';startExam(true);finishExam();assert.ok(ownKeys().length>=13);assert.ok(root.innerHTML.includes('Unanswered'));
console.log('Verified daily plan, role coverage, quiz grading, spaced review, assessment feedback, streak, deadlines and sync payload.');
`,ctx);
vm.runInContext(`
assert.equal(toolSet.length,100);
for(let i=0;i<toolSet.length;i++){selectedUtility=i;let t=toolSet[i];assert.ok(careerTools().includes(esc(t.name)));if(t.inputs)try{t.action(...t.inputs.map(()=>5+' '))}catch(e){assert(!e.name.includes('TypeError'),e.message)}}
for(let level in plans)for(let n of [7,30,60,90,365]){plan().days=n;plan().level=level;assert.equal(stages().at(-1).end,n);for(let d=1;d<=n;d++)assert.ok(unitFor(d).topic)}
for(let p of ['Daily test','Weekly test','Resume builder','Daily roadmap','Career tools']){page=p;render();assert(root.innerHTML.length>400)}
let questions=new Set();for(let i=0;i<365;i++){today=()=>shiftDay(i,baseline);for(let w of [true,false]){if(w&&new Date(today()).getUTCDay()!==1)continue;let d=getTest(w);for(let j=0;j<d.count;j++){let q=uniqueQ(d.start+j);assert(!questions.has(q[1]),q[1]);questions.add(q[1]);assert.equal(new Set(q[2]).size,4)}}}
console.log('Verified 100 tools, 3 levels, 7–365 day plans, daily and weekly question uniqueness:',questions.size);
`,ctx)
vm.runInContext(`
assert.equal(new Set(toolSet.map(t=>t.name)).size,100)
const samples=[
 [1200000,100000,50000,50000],[1000,200,75],[100,10,20],[50,30,40,30],[10,20,30,5],[30,40,20],[20,15,3,2],[120,12,3,6],[50,8,7,9,6],[100,120],
 [1,2],[60,25,5],[20,2,7],[60,3,2,1],[4,1,60],[90,10,1,2,1],[50,60,4,1,5],[30,3,16,2],[80,90,75],[10,2,8,30]
]
for(let [j,t] of toolSet.slice(50).entries()){
 let args=samples[j]||t.spec.map(f=>f.type==='#'?1:'Build SQL projects. SQL required. Remote work.')
 const value=t.action(...args.map(String))
 assert(value.length>0,t.name)
 assert(!/NaN|undefined|Infinity/.test(value),t.name)
}
assert.match(toolSet[50].action(...samples[0]),/10,00,000/)
assert.throws(()=>toolSet[50].action(10,30,0,0))
assert.match(toolSet[61].action(...samples[11]),/2 blocks/)
assert.match(toolSet[72].action('SQL,Java','sql'),/1 of 2 covered/)
assert.match(toolSet[78].action('Java','JavaScript'),/Add a concrete example/)
toolCategory='New';assert(toolTiles().includes('50 tools'))
page='Career tools';openKit(50);starKit(50,{});assert.equal(progressData().study.toolPrefs.stars[0],50)
assert.equal(kitPrefs().recent[0],50)
console.log('50 new tools exercised, filters and preferences passed.')
`,ctx)
vm.runInContext(`
assert.equal(labs.length,25)
assert.equal(new Set(labs.map(x=>x.id)).size,25)
for(let g=0;g<5;g++){labHome(g);assert.equal(labMatches().length,5)}
labHome()
assert(root.innerHTML.includes('0 of 25 completed'))
for(const [i,x] of labs.entries()){
 assert(x.example&&x.why&&x.rubric.every(Boolean)&&x.options[x.key])
 labOpen(i)
 assert(root.innerHTML.includes(esc(x.q)))
 labChoose((x.key+1)%3)
 assert.equal(labStatus(x),'Review')
 labChoose(x.key)
 assert.equal(labStatus(x),'In progress')
 labUpdate({draft:'<script>test</script> draft',checks:[true,true,false]})
 assert(!labReady(x,labEntry(x)))
 labUpdate({checks:[true,true,true]})
 labFinishWork()
 assert(root.innerHTML.includes('&lt;script&gt;'))
 assert.equal(labStatus(x),'Completed')
}
assert.equal(labDone(),25)
assert(progressData().study.labs.debug.done)
go('Dashboard');assert(root.innerHTML.includes('25 of 25 labs completed'))
go('My progress');assert(root.innerHTML.includes('5 of 5 labs completed'))
console.log('All 25 labs, review states, completion gates, dashboard and progress passed.')
`,ctx)
vm.runInContext(`
assert.equal(jobCatalog.length,180)
assert.equal(new Set(jobCatalog.map(x=>x.name)).size,180)
assert.equal(jobStates.length,23)
assert.equal(privateSources.length,25)
for(let i=0;i<180;i++){
 jobOpen(i)
 assert(root.innerHTML.includes(esc(jobCatalog[i].name)),jobCatalog[i].name)
 assert(!root.innerHTML.includes('https://undefined'))
}
assert(jobMath(115,['2005-12-20','2026-12-19','18','21']).includes('20 completed'))
assert(jobMath(118,[50000,2000,3000,1000]).includes('44,000'))
assert(jobMath(120,[10,2,4,1]).includes('38 marks'))
assert(dailySet().every(x=>x.options[x.key]===x.a))
jobPin(7);jobsHome(-2);assert(root.innerHTML.includes('Insurance Jobs'))
console.log('180 unique entries, saved filters, calculators and GK keys passed.')
`,ctx)
vm.runInContext(`
assert.equal(extraJobs.length,36)
assert.equal(jobCatalog[146].name,'NEET UG')
assert.equal(jobCatalog[177].name,'1-on-1 Senior Mentor Calls (Paid)')
assert.equal(jobCatalog[179].name,'60-Second Swipeable Job Feed')
assert.equal(entranceDates[2].length,0)
assert.equal(entranceDates[0].length,6)
assert.equal(entranceDates[1][0],'2027-05-23')
assert.equal(riskReview('Pay a registration fee and share an OTP via Telegram').length,3)
assert.equal(riskReview('Please review the role description.').length,0)
const rates=comparePay([900000,100000,50000,50,950000,0,0,0,1000000])
assert.equal(rates[0][0],1050000)
assert.equal(rates[0][1],rates[1][1])
assert.equal(rates[0][3],'-10%')
assert.throws(()=>comparePay([1,0,0,120,1,0,0,0,0]))
const site=portfolioSource(['<img>','QA','Summary','Test','Project','javascript:alert(1)'])
assert(site.includes('&lt;img&gt;')&&!site.includes('javascript:'))
const samplePosting={c:'Example',r:'Developer',url:'https://example.org/role',date:''}
assert(trackFeedCard(samplePosting));assert(!trackFeedCard(samplePosting))
const count=state.jobs.length
assert(trackFeedCard({...samplePosting,board:true,url:'https://example.org/jobs'}))
assert.equal(state.jobs.length,count)
assert(feedPage().includes('Saved search pages'))
assert.equal(noticeCards(Date.parse('2030-01-01')).length,0)
console.log('Entrance dates, offer screening, comparison, portfolio and feed checks passed.')
`,ctx)
