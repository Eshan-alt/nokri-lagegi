// Each row is a stable category. Store progress by slug, independent of display order.
const labGroups=['Software delivery','Data & AI','Product & business','Engineering & research','Workplace skills']
const labRows=[
[
'debug|Debugging & incident triage|A new release makes checkout fail only for empty carts. Which investigation gives the clearest signal?|Compare empty and populated requests on both versions|Restart every service|Change the database timeout|0|Vary one condition at a time. Comparing versions separates a regression from an existing edge case.|Write a bug ticket for the release owner.|Reproduction steps|Expected and observed behaviour|Regression test|On version 2, remove the last item and open checkout. The screen crashes instead of showing an empty state. Version 1 shows the empty state. Add a test that removes the final item and checks for a disabled payment button.',
'git|Git collaboration|A teammate pushed a faulty change to a shared main branch. How can you undo it while preserving shared history?|Delete the repository|Revert the faulty commit through review|Reset main and force push|1|A revert records a new inverse change. Teammates can pull it without rewriting their existing history.|Draft a pull request that reverses a broken date formatter.|User impact|Scope of revert|Verification steps|Dates shifted by a day for users in India. This change reverts only the formatter update and keeps the new layout. Check a timestamp across midnight in IST and UTC before merging.',
'api|API contracts|A phone retries after a timeout. How can the service avoid creating two bookings for one request?|Increase the timeout|Generate a new booking on each retry|Reuse an idempotency key with an atomic uniqueness check|2|The server must associate the key with the original operation and prevent concurrent duplicates. A client timeout alone tells you nothing about completion.|Specify the retry behaviour for a seat reservation endpoint.|Key scope|Repeated request|Conflicting payload|Scope the key to the signed-in user and endpoint. Store the request fingerprint and booking atomically. Return the original booking on an identical retry and reject a different seat under the same key.',
'qa|Quality assurance|A form accepts whole ages 18 through 30 inclusive. Which four tests best cover the boundaries?|17, 18, 30, 31|18, 20, 24, 30|1, 5, 40, 90|0|Testing both sides of each limit exposes inclusive versus exclusive comparisons.|Design a small test suite for an upload limit of 5 MB inclusive. Assume decimal megabytes.|Just below the limit|Exactly at the limit|Just above the limit|Accept a valid file of 4,999,999 bytes and one of 5,000,000 bytes. Reject 5,000,001 bytes with an explanation. Repeat on the server to verify both layers agree.',
'deploy|Release engineering|A rollout to 5% of users doubles errors compared with the unchanged group. What comes next?|Immediately expand to everyone|Pause rollout and restore the healthy version|Hide the alert until tomorrow|1|A staged rollout limits exposure. A known healthy version gives a recovery path while the team investigates.|Write a release plan for a new search ranking model.|Limited initial audience|Quality and reliability metrics|Rollback trigger|Start with 5% of sessions. Compare successful searches and p95 latency against the old ranking. Revert the flag if errors exceed twice the baseline for five minutes, then inspect the failed queries.'
],
[
'clean|Data quality|A sales export repeats order IDs because each order contains multiple items. What should you check before removing rows?|The spreadsheet font|Whether order IDs are numeric|What one row represents and which keys identify it|2|A repeated order can contain several legitimate lines. Establish the unit of observation before deduplicating.|Describe how to clean a file with order ID, line ID, quantity and price.|Composite key|Invalid value policy|Reconciliation|Use order ID plus line ID as the key. Investigate conflicting duplicates and flag missing prices. Compare the cleaned sum of quantity times price with the billing ledger.',
'sheet|Spreadsheet modelling|A formula in C2 multiplies B2 by a shared rate in F1. Which formula copies down correctly?|=B2*$F$1|=$B$2*F1|=B2*F1|0|An absolute reference holds the rate fixed while the relative reference advances with each row.|Design a sheet for units, price, revenue and revenue after a shared discount in H1.|Row formula|Fixed assumption|Check with sample values|Place units and price in A2 and B2. Set C2 to =A2*B2 and D2 to =C2*(1-$H$1). With 10 units at ₹50 and a 10% discount, D2 should show ₹450.',
'chart|Dashboard design|Which chart best shows weekly sign-ups over six months?|A pie with 26 slices|A line chart with a time axis|An unordered list of weeks|1|A chronological axis makes trends and unusual weeks easier to see.|Outline a dashboard that helps a placement cell spot application drop-offs.|Audience decision|Stage conversion measure|Useful comparison|Show the placement team how many eligible students applied and how many reached interviews. Divide interviewees by applicants in the same cohort. Compare branches and show counts alongside rates so small groups are visible.',
'experiment|A/B testing|A team changes the signup page during festival week. Which comparison best isolates the change?|Last month versus festival week|Only visitors who signed up|Concurrent randomly assigned visitor groups|2|Random assignment during the same period reduces calendar effects and selection bias.|Plan a test of a shorter campus registration form.|Randomisation unit|Primary outcome|Guardrail|Assign each student once to the current or shorter form. Compare completed registrations per assigned student after seven days. Monitor missing mandatory information and set the sample size before starting.',
'eval|AI output evaluation|A summary invents a deadline. What would directly detect that error?|Compare each factual claim with its source|Measure answer length|Ask whether the wording sounds confident|0|Fluent writing can still contain unsupported details. Ground each assertion in the original material.|Design a check for an AI summary of a placement notice.|Source evidence|Missing information rule|Escalation path|Map role, cutoff and deadline to exact lines in the notice. Mark an absent deadline as unspecified. If two dates conflict, show both passages to the placement coordinator before publication.'
],
[
'discovery|Customer discovery|You want to understand why students abandon applications. Which question provides the most useful evidence?|Would you love a simpler app?|Walk me through the last application you stopped midway.|Do you agree our form is too long?|1|A recent concrete experience reveals behaviour without suggesting the answer.|Draft three questions for a student who missed a deadline.|Recent example|Actual obstacles|Current workaround|How did you first hear about the last opening you missed? What happened between seeing it and the deadline? How do you keep track of other deadlines now?',
'priority|Product prioritisation|Two features have equal impact per person and equal confidence. A reaches 600 people in 3 weeks. B reaches 900 in 6. Which delivers more reach per week?|B at 900 per week|Both are equal|A at 200 per week|2|A reaches 200 people per week of effort. B reaches 150. This comparison assumes similar value per person.|Choose between a deadline alert for 400 students in 2 weeks and a theme for 600 in 5 weeks.|Comparable ratio|Recommendation|Assumption that could change it|The alert reaches 200 students per week of effort versus 120 for the theme. Start with the alert if impact is similar. Reconsider if most students already receive reliable alerts.',
'market|Market sizing|Estimate daily canteen orders from 4,000 students, 60% attending and 1.5 orders per attendee. What is the estimate?|3,600|2,400|6,000|0|Multiply the eligible population by participation and frequency. Orders and unique buyers are different units.|Estimate notebook demand for 2,000 students over a semester. State your assumptions.|Buyer population|Purchase frequency|Sensitivity range|Assume 75% buy notebooks and each buys four. That gives 1,500 buyers and 6,000 notebooks. At three to five each, demand ranges from 4,500 to 7,500.',
'economics|Unit economics|A meal sells for ₹120 and costs ₹75 in ingredients plus ₹15 in packaging. What remains toward fixed costs per meal?|₹45|₹30|₹90|1|Contribution equals price minus all variable costs. Fixed costs still have to be covered.|Find the break-even order volume for ₹12,000 monthly fixed costs using this example.|Contribution per order|Break-even volume|Cost sensitivity|Each order contributes ₹30, so 400 orders cover ₹12,000. If packaging rises by ₹5, contribution falls to ₹25 and the target becomes 480 orders.',
'operations|Operations planning|Three stations process 60, 40 and 55 units per hour in sequence. Which upgrade can raise steady throughput first?|Speed up the first station|Add storage at the end|Increase capacity at the second station|2|The slowest required step caps sustained output. After that step improves, another station may become the constraint.|Plan for demand of 50 units per hour with the same three stations.|Current bottleneck|Minimum extra capacity|New constraint|Station two needs at least 10 extra units per hour. Raising it to 60 makes station three the new bottleneck at 55. Track queues to check whether variation consumes the five-unit margin.'
],
[
'sensors|Sensor calibration|A sensor consistently reads 2 degrees high at three reference temperatures. Which model is the simplest first check?|Constant offset|Random missing data|A tenfold gain error|0|A stable difference suggests an offset. Test on independent reference points before relying on the correction.|Write a calibration note for readings 12, 22 and 32 at references 10, 20 and 30.|Observed differences|Proposed correction|Independent validation|All three errors are +2. Subtract 2 from the raw reading over the tested range. Check repeated readings at an unused reference of 25 and record residual error.',
'tolerance|Design tolerances|A hole is 10.10 ± 0.03 mm. A shaft is 10.00 ± 0.02 mm. What is the minimum diametral clearance?|0.10 mm|0.05 mm|0.15 mm|1|Subtract the largest shaft, 10.02, from the smallest hole, 10.07.|Evaluate a design that requires clearance between 0.04 and 0.12 mm inclusive.|Minimum and maximum|Pass or fail|Design adjustment|The range is 0.05 to 0.15 mm. The upper limit fails. A 10.08 ± 0.02 mm hole with the same shaft yields 0.04 to 0.12 mm, leaving no extra margin.',
'root|Root cause analysis|Defects rise after a supplier change. What best tests whether the new material is responsible?|Assume timing proves cause|Change operator and material together|Compare old and new lots under the same conditions|2|Holding other variables stable helps separate material effects from process changes.|Outline a small investigation into a rise in cracked housings.|Control group|Comparable measurement|Decision based on results|Interleave equal samples of old and new lots on the same machine. Use the same inspection method and compare cracks per 100 parts. If the increase persists across lots, investigate material properties with the supplier.',
'paper|Research paper critique|A paper reports a higher score using more training data than its baseline. Which concern matters most?|The gain could come from the extra data|The title is long|The model has a short name|0|A change in training data confounds a claim about the method itself.|Review a claim that a new classifier improves accuracy from 80% to 83% on a different test set.|Size of observed difference|Comparison flaw|Fair repeat|The reported gap is three percentage points. Different test sets may differ in difficulty. Evaluate both models on the same held-out examples and report paired results across runs.',
'reproduce|Reproducible experiments|A teammate cannot reproduce a result. Which handoff helps most?|A screenshot of the final score|Versioned code, data split, environment and run command|Only the model name|1|A reproducible result needs enough detail to recreate both the inputs and the procedure.|Write a minimal reproducibility checklist for an experiment comparing two models.|Data and split version|Configuration and seeds|Expected output|Record the dataset revision and exact split IDs. Pin dependencies and save the command and seeds for both configurations. Export per-run metrics and compare the mean and spread against the reference results.'
],
[
'conflict|Conflict resolution|Two teammates disagree on a framework before a deadline. Which response best moves the work forward?|Choose whichever is newest|Wait for one person to give in|Agree on constraints and test the riskiest assumption|2|Shared criteria make a technical disagreement testable and give the team a decision deadline.|Write a short message to settle a disagreement about the project stack.|Shared goal|Bounded test|Decision rule|We need a working demo by Friday. Can each of us spend 45 minutes testing login integration today? At 4 pm we will pick the option that meets the requirements with the least remaining work.',
'feedback|Giving feedback|A classmate missed two handoffs. Which opening gives them something concrete to address?|The last two files arrived after review started. What got in the way?|You are always careless.|Everyone is disappointed.|0|Name an observable behaviour and its impact, then invite context before deciding on a fix.|Give feedback about a demo that skipped the user problem.|Specific observation|Effect on audience|Actionable request|Yesterday the demo opened with the architecture diagram. Two reviewers asked who would use the product. Could we start with a 30-second user story and then show the design?',
'stakeholder|Stakeholder updates|A delivery date is slipping. What should the sponsor hear first?|Every completed task in order|The impact, options and decision needed|Technical logs without context|1|A decision-maker needs the consequence and the choice before implementation details.|Write a four-line update for a delayed campus app launch.|Revised timeline|Alternative with trade-off|Decision deadline|The full launch moves from Monday to Thursday due to testing. We can still release registration on Monday if reports wait. This preserves signups but delays analytics. Please confirm the scope by Friday noon.',
'inclusion|Accessible collaboration|Some teammates cannot attend a live meeting. How can they contribute before the decision?|Share only the final result|Use an unrecorded voice discussion|Send an accessible pre-read and allow written input|2|Giving people time and more than one way to contribute improves participation.|Plan an inclusive design review for a team across time zones.|Accessible material|Asynchronous comment period|Decision record|Share headings, text descriptions of diagrams and open questions in advance. Allow 24 hours for written comments. Publish the decision, rationale and unresolved concerns in the same document.',
'firstmonth|Internship onboarding|On your first day a mentor assigns an ambiguous project. What should you clarify first?|The intended user, success criteria and first milestone|The final slide colours|How to expand the scope|0|Early agreement on outcomes and feedback reduces the risk of spending weeks on the wrong problem.|Draft a first-month plan for an internship improving a reporting workflow.|First-week discovery|Midpoint deliverable|Final demonstration|Week 1, shadow report users and measure time spent. By week 2, demo one automated step and collect feedback. In weeks 3 and 4, test on a second report and present time saved, limitations and handover notes.'
]]
const labs=labRows.flatMap((rows,group)=>rows.map(row=>{
 const [id,name,q,a,b,c,key,why,task,r1,r2,r3,example]=row.split('|')
 return {id,name,group,q,options:[a,b,c],key:Number(key),why,task,rubric:[r1,r2,r3],example}
}))

let labIndex=-1, labFilter=-1, labSearch=''
const labBook=()=>studyData().labs??={}
const labEntry=x=>labBook()[x.id]||{}
const labDone=()=>labs.filter(x=>labEntry(x).done).length
const labStatus=x=>{
 const d=labEntry(x)
 return d.choice!=null&&d.choice!==x.key?'Review':d.done?'Completed':d.choice!=null||d.draft?'In progress':'Start'
}
function labHome(filter=-1){
 labIndex=-1;labFilter=filter;labSearch='';go('Skill labs')
}
function labOpen(i){
 labIndex=i;studyData().lastLab=i;save();go('Skill labs')
}
function labUpdate(change){
 const x=labs[labIndex]
 labBook()[x.id]={...labEntry(x),...change}
 save()
}
function labChoose(i){
 labUpdate({choice:i});render()
}
function labDraft(el){
 labUpdate({draft:el.value,done:false,checks:[]})
 document.querySelectorAll('.labChecks input').forEach(n=>n.checked=false)
 $('#labMessage').textContent='Draft saved on this device. Review your updated answer.'
 $('#labFinish').disabled=false
}
function labCheck(i,on){
 const checks=[...(labEntry(labs[labIndex]).checks||[])]
 checks[i]=on;labUpdate({checks,done:false})
 $('#labFinish').disabled=false
 $('#labMessage').textContent='Self-review saved.'
}
function labReady(x,d){
 return d.choice===x.key&&d.draft?.trim().length>=20&&x.rubric.every((_,i)=>d.checks?.[i])
}
function labFinishWork(){
 const x=labs[labIndex],d=labEntry(x)
 if(!labReady(x,d)){ $('#labMessage').textContent='Choose the correct response, write at least 20 characters and check each review point.';return }
 if(!d.completedAt)recordStudy('Lab')
 labUpdate({done:true,completedAt:d.completedAt||today()});render();window.scrollTo(0,0)
}
function labMatches(){
 return labs.filter(x=>(labFilter===-1||labFilter===x.group||labFilter===-2&&labStatus(x)==='Review'||labFilter===-3&&labStatus(x)==='In progress'||labFilter===-4&&labStatus(x)==='Completed')&&[x.name,x.task,x.q,labGroups[x.group]].join(' ').toLowerCase().includes(labSearch.trim().toLowerCase()))
}
function labCards(){
 const list=labMatches()
 return list.map(x=>{
 const i=labs.indexOf(x),s=labStatus(x)
 return '<button class="labCard lg'+x.group+'" onclick="labOpen('+i+')"><span><small>'+labGroups[x.group]+'</small><b>'+String(i+1).padStart(2,'0')+'</b></span><strong>'+esc(x.name)+'</strong><p>'+esc(x.task)+'</p><em>'+s+' →</em></button>'
 }).join('')||'<p class="card">No labs in this view. <button class="soft small" onclick="labHome()">Show all labs</button></p>'
}
function labFilters(){
 return [[-1,'All'],...labGroups.map((g,i)=>[i,g]),[-2,'Review'],[-3,'In progress'],[-4,'Completed']].map(([i,g])=>'<button class="chip '+(labFilter===i?'on':'')+'" aria-pressed="'+(labFilter===i)+'" onclick="labFilter='+i+';render()">'+g+'</button>').join('')
}
function labHub(){
 const n=labDone(),last=studyData().lastLab
 const resume=labs[last]&&labStatus(labs[last])!=='Completed'?Number(last):labs.findIndex(x=>labStatus(x)!=='Completed')
 return title('Skill labs','25 practical categories across five fields. Each lab includes a decision and a short assignment.')+
 '<div class="labHero"><div><small>YOUR PRACTICE</small><h3>'+n+' of 25 completed</h3><progress aria-label="Completed labs" max="25" value="'+n+'"></progress></div>'+
 (resume>=0?'<button class="lime" onclick="labOpen('+resume+')">'+(last===resume?'Resume':'Next')+' · '+esc(labs[resume].name)+' →</button>':'<b>All labs complete</b>')+'</div>'+
 '<input aria-label="Search skill labs" type="search" placeholder="Search labs and assignments" value="'+esc(labSearch)+'" oninput="labSearch=this.value;document.getElementById(\'labCards\').innerHTML=labCards()"><div class="chiprow">'+labFilters()+'</div><div class="grid" id="labCards">'+labCards()+'</div>'
}
function labDetail(){
 const x=labs[labIndex],d=labEntry(x),correct=d.choice===x.key
 const next=labs.findIndex((v,i)=>i>labIndex&&!labEntry(v).done)
 const pending=next<0?labs.findIndex(v=>!labEntry(v).done):next
 const back='<button class="ghost small" onclick="labIndex=-1;render();window.scrollTo(0,0)">All labs</button>'
 return title(esc(x.name),labGroups[x.group]+' · Lab '+(labIndex+1)+' of 25',back)+
 (d.done?'<div class="labHero"><b>Completed · '+esc(d.completedAt)+'</b>'+(pending>=0?'<button class="lime" onclick="labOpen('+pending+')">Next · '+esc(labs[pending].name)+' →</button>':back)+'</div>':'')+
 '<div class="labPair"><section class="card"><small>01 / MAKE A DECISION</small><h3>'+esc(x.q)+'</h3>'+
 x.options.map((a,i)=>'<button class="labOption '+(i===d.choice?(correct?'labYes':'labNo'):'')+'" aria-pressed="'+(i===d.choice)+'" onclick="labChoose('+i+')" '+(correct?'disabled':'')+'>'+String.fromCharCode(65+i)+' · '+esc(a)+'</button>').join('')+
 (d.choice==null?'<p>Choose one response to see the reasoning.</p>':'<div class="labWhy" role="status"><b>'+(correct?'Correct':'Try again')+'</b><p>'+esc(x.why)+'</p></div>')+'</section>'+
 '<section class="card"><small>02 / PUT IT INTO PRACTICE</small><h3>'+esc(x.task)+'</h3><textarea maxlength="1200" aria-label="Your assignment" placeholder="Write your response here. Drafts save automatically." oninput="labDraft(this)">'+esc(d.draft)+'</textarea>'+
 '<details><summary>Compare with a sample response</summary><p>'+esc(x.example)+'</p></details><h4>Self-review</h4><div class="labChecks">'+
 x.rubric.map((r,i)=>'<label><input type="checkbox" '+(d.checks?.[i]?'checked':'')+' onchange="labCheck('+i+',this.checked)">'+esc(r)+'</label>').join('')+'</div>'+
 '<button id="labFinish" onclick="labFinishWork()" '+(d.done?'disabled':'')+'>Mark complete</button><p id="labMessage" role="status">'+(d.done?'Completed. Editing your answer reopens the review.':'Check each item you covered. You evaluate the written work.')+'</p></section></div>'
}
function labStrip(filter=-1){
 const group=labs.filter(x=>filter===-1||x.group===filter)
 return '<button class="calendar-strip course-banner labStrip" onclick="labHome('+filter+')"><span><b>'+(filter===-1?'Skill labs':labGroups[filter])+'</b><small>'+group.filter(x=>labEntry(x).done).length+' of '+group.length+' labs completed</small></span><strong>Explore labs →</strong></button>'
}
icons['Skill labs']='◫'
sections[0][1].splice(1,0,'Skill labs')
features.splice(1,0,['◫','Skill labs','Practise decisions and assignments in 25 categories.','Skill labs'])
const preLabShell=shell
shell=function(body){
 if(page==='Dashboard')body=body.replace('<div class="stats">',labStrip()+'<div class="stats">')
 if(page==='My progress')body+=labStrip()+labGroups.map((g,i)=>labStrip(i)).join('')
 const links={'DSA library':0,'Languages':0,'Aptitude tests':1,'Application tracker':2,'Resources':3,'Study workspace':3,'Mock interviews':4}
 if(Object.hasOwn(links,page)&&!quiz&&!interview&&!(page==='DSA library'&&dsaDetail!==null))body+=labStrip(links[page])
 return preLabShell(body)
}
const beforeLabRender=render
render=function(){
 if(page!=='Skill labs')return beforeLabRender()
 $('#app').innerHTML=shell(labIndex<0?labHub():labDetail())+modalHTML()
 const tag=$('.barright .tag');if(tag)tag.textContent=hasPro?'Premium':'Free plan'
 const avatar=$('.avatar');if(avatar)avatar.onclick=()=>showAccount('login')
}
render()
