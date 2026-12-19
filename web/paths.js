// Stable IDs keep progress independent of display order.
const careerPaths = [
 ['office','Office & administration','First job','Data Entry & Back-Office Jobs','Build a clean contact sheet','Enter ten fictional contacts with city, date and status','Flag duplicates and blank fields','Filter by city and write a two-line handover','How would you prevent duplicate records?'],
 ['service','Customer support','First job','BPO & Telecalling Jobs','Handle a delayed order','Write an opening that acknowledges the delay','Ask for the order reference without requesting payment details','Draft a follow-up with a clear next update','What can you promise before the courier replies?'],
 ['retail','Retail & store sales','First job','Local & Frontline Jobs','Recommend a product','Compare two products by cost, use and warranty','Write three questions about the shopper’s priorities','Record a one-minute pitch that respects the budget','When would you recommend the cheaper product?'],
 ['hotel','Hospitality & travel','First job','Hospitality & Travel Jobs','Resolve a booking mix-up','Draft a confirmation with dates and room type','List two alternatives for an unavailable room','Write a shift handover with the guest’s preference','How would you respond to an upset guest?'],
 ['trade','ITI & skilled trades','Vocational','ITI Pass Jobs','Prepare a workshop log','Choose a trade and list five tools by purpose','Create a tool issue and return register','Write a note reporting a missing item to a supervisor','How would you report damaged equipment?'],
 ['ops','Warehouse & logistics','Vocational','Quick Commerce & Logistics Jobs','Reconcile stock','Build a table of five items with opening stock','Add incoming and outgoing units and calculate balances','Compare against a sample count and flag a mismatch','What would you check before changing a count?'],
 ['apprentice','Apprenticeships','Vocational','Apprentice Jobs','Make an application checklist','Find one apprenticeship notice and record its source','Compare the listed requirements with your training','Draft a short introduction naming one practical skill','What do you want to learn from a supervisor?'],
 ['clinic','Healthcare administration','Vocational','Healthcare & Pharma Jobs','Organise a reception desk','Make a fictional appointment schedule','Identify two overlapping slots','Draft a private rescheduling message without medical details','How would you protect visitor privacy?'],
 ['accounts','Accounts & commerce','Graduate','Graduate Jobs (BA / B.Com / B.Sc)','Reconcile an invoice list','Make five fictional invoices with IDs and totals','Match receipts by ID and calculate the unpaid balance','Write a reminder for one overdue invoice','How would you investigate a partial payment?'],
 ['data','Data analysis','Graduate','AI & Data Science Jobs','Explain a sales trend','Create a weekly table of visits and orders','Calculate orders divided by visits for each week','Chart the rate and explain one limitation','Why might orders rise while conversion falls?'],
 ['teach','Teaching & tutoring','Graduate','School & Coaching Faculty Jobs','Design a five-minute lesson','Choose one concept and write a learning goal','Make one worked example and a practice question','Write an exit question and an answer key','How would you help someone who missed the key idea?'],
 ['growth','Digital marketing','Graduate','Sales & Marketing Jobs','Plan a launch campaign','Define one audience and a specific action','Write two headlines for the same offer','Choose a metric and explain how to compare results','How do you distinguish interest from sales?'],
 ['return','Career restart','Flexible work','Women Returnee & Diversity Jobs','Build a return-to-work story','Pick a target role and two transferable skills','Make a recent sample that demonstrates one skill','Write a short introduction focused on current readiness','What recent work shows that your skills are current?'],
 ['remote','Remote work','Flexible work','Work From Home (WFH) Jobs','Run an asynchronous handover','Write an update covering progress and blockers','Set a deadline with a time zone and an owner','Create a checklist a teammate can follow independently','When would you switch from chat to a call?'],
 ['solo','Freelance services','Flexible work','Freelance & Gig Jobs','Scope a client project','Describe a deliverable and one exclusion','Define a milestone and a revision limit','Draft a handoff note with acceptance criteria','How would you handle an extra request?'],
 ['student','Part-time & student work','Flexible work','Part-Time & Student Jobs','Plan a realistic shift schedule','Block class and commute times on a weekly calendar','Find two repeatable work windows','Write an availability message including exam weeks','How would you handle a shift that clashes with class?']
].map(([id,name,group,job,project,...tasks])=>({id,name,group,job,project,question:tasks.pop(),tasks}))

// The build removes the case bank from free responses.
const pathCases = {
 office:['Two rows share a phone number but have different names. Merge them?','Check the original forms and unique IDs. A family may share a phone. Keep both until verified and log the decision.'],
 service:['A customer has called twice and tracking is unavailable. What now?','Summarise both calls, own the escalation and set a specific update time. Avoid guessing a delivery date.'],
 retail:['A buyer wants a feature only available above budget.','Find out whether it is essential, explain the trade-off and offer a lower-cost alternative without pressure.'],
 hotel:['A confirmed room is unavailable and the guest arrives in ten minutes.','Check equivalent inventory, escalate for approved alternatives and confirm the guest’s choice before changing anything.'],
 trade:['Your register shows a tool checked out but it is on the shelf.','Match the serial number, verify the return with the borrower and document the correction with the supervisor.'],
 ops:['Start with 36 boxes, receive 14 and ship 21. The shelf holds 27.','Expected stock is 29, so two are missing. Recount, check dispatch times and damaged stock, then document the variance.'],
 apprentice:['A task is new and the supervisor is busy.','Explain what you know, request a demonstration and wait for supervision before attempting unfamiliar work.'],
 clinic:['A caller asks for another visitor’s appointment time.','Avoid confirming attendance. Follow the desk’s identity and authorisation process and offer an approved contact channel.'],
 accounts:['A ₹6,000 receipt covers a ₹4,500 invoice. Where does the rest go?','Identify the ₹1,500 difference. Check the remittance and other invoices before allocating the excess. Record the unresolved balance.'],
 data:['Visits grow from 100 to 200 and orders from 10 to 16. Was the campaign effective?','Orders grew 60%, but conversion fell from 10% to 8%. Ask about cost, goals and traffic mix before assigning credit.'],
 teach:['Half your class answered the same question incorrectly.','Ask learners to explain the mistaken step, demonstrate a counterexample, then use a new question to check understanding.'],
 growth:['Ad A gets 20 leads from 400 visits. B gets 12 from 200. Which wins?','B converts at 6% versus 5% for A. A has more leads. Compare cost and qualified outcomes before scaling.'],
 return:['The role uses a tool introduced during your break.','Name the gap, link it to a familiar workflow and describe a recent practice task with a measurable result.'],
 remote:['A teammate is offline and a decision is due today.','Summarise options, identify a reversible next step and escalate to the agreed backup with a deadline and time zone.'],
 solo:['A client requests three extra versions the day before handoff.','Restate the scope, offer a revised timeline and quote, then get written agreement before changing the delivery.'],
 student:['Your exam timetable changes after shifts are assigned.','Notify the manager early, propose specific alternative slots and confirm approved coverage in writing.']
}
let pathGroup='All', pathOpen=''
function pathProgress(){return studyData().careerPaths??={}}
function markPath(id,i){
 const progress=pathProgress()
 progress[id]=(progress[id]||0)^(1<<i)
 save()
 render()
}
function pathView(){
 const p=careerPaths.find(x=>x.id===pathOpen)
 const flags=id=>pathProgress()[id]||0
 const count=id=>[1,2,4].filter(bit=>flags(id)&bit).length
 if(!p){
 const groups=['All',...new Set(careerPaths.map(x=>x.group)),'Started']
 return title('Career paths','Choose a role, build a work sample and practise a real interview question.')+
 '<div class="actions path-tabs">'+groups.map(g=>`<button aria-pressed="${g===pathGroup}" class="${g===pathGroup?'':'ghost'}" onclick="pathGroup='${g}';render()">${g}</button>`).join('')+'</div><div class="path-grid">'+
 (careerPaths.filter(x=>pathGroup==='All'||pathGroup===x.group||pathGroup==='Started'&&flags(x.id)).map(x=>`<button class="path-card" onclick="pathOpen='${x.id}';render();window.scrollTo(0,0)"><small>${x.group}</small><strong>${esc(x.name)}</strong><span>${esc(x.project)}</span><b>${count(x.id)===3?'Complete':count(x.id)?count(x.id)+'/3 tasks':'Start free'} →</b></button>`).join('')||'<p>Check off a task in any path to see it here.</p>')+'</div>'
 }
 const index=jobCatalog.findIndex(x=>x.name===p.job)
 const sample=pathCases[p.id]
 return `<div class="path-detail"><button class="ghost" onclick="pathOpen='';render()">← Career paths</button>
 ${title(esc(p.name),esc(p.project))}
 <section class="card"><h3>Work sample · ${count(p.id)}/3</h3>
 <progress max="3" value="${count(p.id)}"></progress>
 ${p.tasks.map((t,i)=>`<label><input type="checkbox" ${flags(p.id)&(1<<i)?'checked':''} onchange="markPath('${p.id}',${i})">${esc(t)}</label>`).join('')}
 <div class="actions"><button onclick="jobOpen(${index})">Browse related jobs →</button>${btn('Build resume','Resume builder','ghost')}</div></section>
 <section class="card"><h3>Interview warm-up</h3><p>${esc(p.question)}</p>
 <p>Give yourself one minute. Describe the situation, your action and the result.</p></section>
 <section class="card path-pro"><h3>Placement Pro · Case practice</h3>
 ${sample?`<p>${esc(sample[0])}</p><details><summary>Compare your answer</summary><p>${esc(sample[1])}</p></details>`:
 `<p>Practise a second scenario for each of the 16 paths and compare your reasoning with a worked answer.</p>
 <details><summary>Preview a stock case</summary><p>Start with 8 items, receive 5 and sell 4. You count 8. What next?</p><p>Expect 9 items. Recount and check the latest receipts and sales before reporting the missing unit.</p></details>
 <div class="actions">${btn('View Pro options','Subscription','lime')}<button class="ghost" onclick="jobOpen(143)">Earn 30 days with 5 referrals</button></div>`}
 </section></div>`
}
icons['Career paths']='↗'
sections[0][1].splice(2,0,'Career paths')
features.splice(1,0,['↗','Career paths','Build a work sample in 16 fields, from retail to data analysis.','Career paths'])
const beforePaths=render
render=function(){
 if(page!=='Career paths')return beforePaths()
 if(feed||feedLoading)stopFeed()
 $('#app').innerHTML=shell(pathView())+modalHTML()
 const badge=$('.barright .tag')
 if(badge)badge.textContent=hasPro?'Premium':'Free plan'
 const avatar=$('.avatar')
 if(avatar)avatar.onclick=()=>showAccount('login')
}
render()
