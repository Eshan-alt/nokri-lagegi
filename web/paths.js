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
 ['student','Part-time & student work','Flexible work','Part-Time & Student Jobs','Plan a realistic shift schedule','Block class and commute times on a weekly calendar','Find two repeatable work windows','Write an availability message including exam weeks','How would you handle a shift that clashes with class?'],
 ["frontend","Frontend development","Technology","IT & Software Jobs","Build an accessible landing page","Sketch a mobile and desktop layout for a fictional shop","Implement semantic sections, responsive styles and a keyboard-friendly form","Test empty inputs and narrow screens; record the fixes","How would you diagnose a layout that breaks on mobile?"],
 ["backend","Backend development","Technology","IT & Software Jobs","Design a task API","Define task fields and request and response formats","Implement or sketch create, list and update routes with validation","Write tests for missing fields and unauthorised access","How would you handle duplicate requests?"],
 ["mobile","Mobile app development","Technology","IT & Software Jobs","Prototype an offline task app","Sketch a task list and edit screen","Specify how local changes queue while offline","Test reconnecting after two devices edit the same task","How do you handle an interrupted network request?"],
 ["qa","Software testing & QA","Technology","IT & Software Jobs","Test a registration flow","List valid, invalid and boundary inputs","Write six cases with steps and expected results","Create one reproducible defect report with severity and evidence","What makes a bug report useful?"],
 ["cloud","Cloud & DevOps","Technology","IT & Software Jobs","Plan a safe release","Draw build, test, staging and production stages","Define a health check and rollback trigger","Write a deployment checklist using a fictional service","When should a deployment be rolled back?"],
 ["security","Cybersecurity & IT support","Technology","IT & Software Jobs","Draft a phishing response checklist","List signs of a suspicious fictional email","Define safe reporting and isolation steps","Write a short awareness message for staff","How would you verify a suspicious password reset request?"],
 ["ai","AI & machine learning","Technology","AI & Data Science Jobs","Evaluate a text classifier","Define two labels and create ten fictional examples","Separate examples for training and evaluation","Compare errors by label and record limitations","Why can accuracy hide a model weakness?"],
 ["ux","UI/UX & product design","Technology","IT & Software Jobs","Redesign a booking flow","Map user goals and friction in a fictional booking form","Wireframe two approaches with clear error messages","Ask a volunteer to try a prototype and note usability issues","How would you prioritise conflicting user feedback?"],
 ["mechanical","Mechanical engineering","Engineering","PSU & Engineering Govt Jobs","Review a fictional component brief","Sketch a bracket and note load and environment assumptions","Compare three materials by mass, cost and corrosion resistance","List validation questions for a qualified engineer","How would you choose a material for a component?"],
 ["civil","Civil engineering","Engineering","Engineering / B.Tech Jobs","Prepare a sample quantity sheet","Use a fictional room plan to calculate floor area","Make an itemised quantity table with consistent units","Record assumptions, exclusions and review questions","How would you handle conflicting drawings?"],
 ["electrical","Electrical engineering","Engineering","Engineering / B.Tech Jobs","Interpret a training circuit diagram","Identify symbols in a low-voltage classroom diagram","Label inputs, outputs and expected states on paper","Create a review checklist without energising equipment","How would you investigate a circuit fault safely?"],
 ["electronics","Electronics & embedded systems","Engineering","EV & Semiconductor Jobs","Simulate a sensor application","Sketch sensor, controller and display blocks","Write pseudocode for range validation","Test sample readings and document failure states","What happens if a sensor reading is missing?"],
 ["solar","Renewable energy & solar","Engineering","Renewable Energy & Solar Jobs","Compare sample generation data","Make a seven-day table of fictional generation readings","Compare daily output against expected values","Write a report highlighting variation and limitations","What can cause lower solar generation?"],
 ["ev","EV & automotive","Engineering","EV & Semiconductor Jobs","Map vehicle service workflow","Draw a fictional service intake and handover process","List information to capture before diagnostics","Draft a status update and escalation checklist","How would you prioritise a suspected vehicle fault?"],
 ["production","Manufacturing & production","Engineering","Local & Frontline Jobs","Map a production process","Draw five stages of a fictional assembly line","Record sample cycle times and identify a bottleneck","Suggest a change and define how quality will be monitored","How would you improve throughput while protecting quality?"],
 ["quality","Quality assurance & inspection","Engineering","Diploma Jobs","Create a defect log","Define three fictional defect categories and inspection criteria","Record sample results for twenty items","Summarise patterns and write a corrective-action request","How do you distinguish a symptom from a root cause?"],
 ["hr","Human resources & recruiting","Business & finance","Post Graduate & MBA Jobs","Design a fair screening rubric","Write role requirements without irrelevant personal criteria","Create a scoring rubric for three fictional applicants","Prepare consistent interview questions and a feedback form","How would you make a hiring process consistent?"],
 ["bank","Private banking & relationship roles","Business & finance","Private Banking & Finance Jobs","Explain a sample account product","Compare fictional account features and fees","Write questions to understand customer needs","Draft a clear disclosure of costs and conditions","How would you handle a customer who dislikes a fee?"],
 ["insurance","Insurance operations","Business & finance","Insurance Jobs (LIC / NIACL / ESIC)","Review a fictional claim file","List documents identified in a sample policy","Build a checklist for missing information","Write a status update without promising an outcome","How would you explain a missing-document request?"],
 ["fintech","Fintech operations","Business & finance","Fintech & NBFC Jobs","Build a payment reconciliation sheet","Create five fictional transaction records","Match settlement IDs and flag unmatched items","Draft a customer update with escalation status","How would you investigate a failed payment?"],
 ["analyst","Business analysis","Business & finance","Post Graduate & MBA Jobs","Write a requirements brief","Describe a fictional process problem and stakeholders","Draft three user stories with acceptance criteria","List assumptions and questions for stakeholders","How do you handle changing requirements?"],
 ["procurement","Procurement & supply chain","Business & finance","Quick Commerce & Logistics Jobs","Compare supplier proposals","Build a table of sample unit prices and lead times","Calculate landed cost with fictional delivery charges","Write a recommendation with risks and alternatives","Why is the cheapest quote not always best?"],
 ["pm","Project coordination","Business & finance","Post Graduate & MBA Jobs","Build a project tracker","Define four fictional milestones and owners","Identify dependencies and a critical deadline","Write a weekly status update with one risk","How do you report a delayed milestone?"],
 ["sales","B2B sales & business development","Business & finance","Sales & Marketing Jobs","Plan a discovery call","Describe a fictional prospect and likely need","Write five discovery questions and qualifying criteria","Draft a follow-up with agreed next steps","How do you address price objections?"],
 ["graphic","Graphic design","Creative & media","Freelance & Gig Jobs","Design a three-format campaign","Choose a fictional brand and audience","Create a poster, square post and story using original artwork","Check readability and export sizes; explain one design choice","How would you handle inconsistent brand assets?"],
 ["video","Video editing & production","Creative & media","Freelance & Gig Jobs","Storyboard a short promo","Write a 30-second script for a fictional service","Plan six shots with captions and transitions","Edit original or permitted material and export a draft","How do you make an edit accessible?"],
 ["writer","Content writing & copywriting","Creative & media","Freelance & Gig Jobs","Write a landing page brief","Define the target reader and a concrete action","Draft a headline, body copy and FAQ","Edit for evidence, clarity and unsupported promises","How do you verify claims before publication?"],
 ["journal","Journalism & communications","Creative & media","Graduate Jobs (BA / B.Com / B.Sc)","Prepare a sourced news brief","Choose a public topic and identify primary sources","Write a factual summary and separate allegations from confirmed facts","Record source links and unanswered questions","How would you correct an inaccurate report?"],
 ["social","Social media management","Creative & media","Sales & Marketing Jobs","Plan a seven-day content calendar","Set an audience and objective for a fictional brand","Draft seven posts with formats and accessibility notes","Define engagement and conversion metrics","How would you respond to a negative comment?"],
 ["photo","Photography & creative services","Creative & media","Freelance & Gig Jobs","Plan a sample product shoot","Create a shot list for an object you own","Compare two lighting arrangements using permitted equipment","Select five images and document edit and usage rights","How would you handle an image-rights request?"],
 ["ssc","SSC & clerical exam preparation","Government & exams","SSC Jobs","Build an exam revision tracker","Choose a current commission notice and record its source","List syllabus topics and available practice time","Complete a short timed practice set and record mistakes","How do you prioritise weak sections?"],
 ["rail","Railway recruitment preparation","Government & exams","Railway Jobs (RRB / RRC)","Make a recruitment readiness file","Locate the relevant official recruitment notice","Record role requirements and required documents","Schedule revision and practise one sample topic","How do you verify a recruitment message?"],
 ["bankexam","Banking exam preparation","Government & exams","Banking Jobs (IBPS / SBI / RBI)","Create a reasoning study plan","List topic areas from an official exam notification","Complete a short practice set with a timer","Review wrong answers and schedule another attempt","How can you improve under timed conditions?"],
 ["civilservice","Civil services & state PSC","Government & exams","UPSC & Civil Services","Write a structured policy answer","Choose a topic from the official syllabus","Collect two credible primary sources and competing perspectives","Write a concise answer with trade-offs and a conclusion","How do you approach an unfamiliar policy question?"],
 ["publicadmin","Public administration & support","Government & exams","State Govt Jobs","Organise a fictional service request register","List sample request IDs and submission dates","Separate pending and resolved cases and flag missing details","Draft a neutral status notice with next steps","How do you handle an incomplete request fairly?"],
 ["legal","Legal support & court administration","Government & exams","Court & Law Govt Jobs","Prepare a fictional case index","Make a document list using fictional case references","Order files by date and label missing items","Write a neutral case-summary outline for review","How would you protect confidential case files?"],
 ["nurse","Nursing career preparation","Health & science","Medical & Nursing Govt Jobs","Practise a simulated shift handover","Create a fictional handover template with non-identifying information","Identify missing administrative information in a sample record","Practise concise communication and escalation to a supervisor","What makes a clinical handover reliable?"],
 ["pharma","Pharmacy & pharmaceutical operations","Health & science","Healthcare & Pharma Jobs","Build a simulated stock register","Create fictional batch and expiry records","Sort the records and flag incomplete entries","Draft a discrepancy report for a qualified supervisor","How would you handle a mismatched batch number?"],
 ["research","Research & higher education","Health & science","Research & Fellowship Jobs (JRF / SRF)","Draft a mini research proposal","Frame a narrow research question","Identify three credible references and a feasible method","Write a limitations paragraph and resource list","How would you avoid cherry-picking evidence?"],
 ["agri","Agriculture & rural development","Health & science","Agriculture & ICAR Jobs","Create a sample field-data log","Define fictional plot IDs and observation fields","Record sample dates and distinguish observations from estimates","Summarise missing data and questions for a specialist","How would you compare results from two plots?"]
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
 student:['Your exam timetable changes after shifts are assigned.','Notify the manager early, propose specific alternative slots and confirm approved coverage in writing.'],
 frontend:["A modal opens but keyboard focus stays behind it.","Move focus into the modal, keep it there while open, support Escape and restore focus to the trigger. Test with keyboard only."],
 backend:["A retry creates two paid-order records.","Use an idempotency key tied to the authenticated account, enforce uniqueness in storage and return the original result on retry."],
 mobile:["An offline edit conflicts with a newer server edit.","Detect the version conflict and retain both values until a merge or explicit choice; never silently overwrite user work."],
 qa:["A checkout error appears only on slow connections.","Record browser and network conditions, reproducible steps and expected behaviour; isolate the failing request and include a sanitised trace."],
 cloud:["A release doubles error rates although CPU remains normal.","Pause rollout, compare error logs and metrics against the previous release, roll back if the threshold is breached and investigate in staging."],
 security:["An employee reports entering credentials on a phishing page.","Escalate to authorised incident responders, revoke active sessions, reset affected credentials through approved channels and preserve evidence."],
 ai:["A classifier scores 95% on a dataset with 95% negative examples.","Compare against an always-negative baseline and inspect precision and recall by class; evaluate on an independent representative set."],
 ux:["Users abandon a form at address entry.","Observe where they hesitate, test shorter or clearer input and compare completion and error rates before choosing a design."],
 mechanical:["A lighter material costs more and has uncertain fatigue behaviour.","Compare requirements, life-cycle cost and validated fatigue data; propose approved testing before recommending a substitution."],
 civil:["A drawing revision changes the specified dimensions.","Check revision status, seek clarification from the authorised engineer, update affected quantities and document the change before proceeding."],
 electrical:["A panel drawing disagrees with field labels.","Stop work and report the discrepancy to authorised personnel. Verify approved documentation and isolation procedures before any inspection."],
 electronics:["A temperature sensor intermittently returns an invalid value.","Flag invalid readings, log the event and design a safe default according to documented requirements; test the recovery path in simulation."],
 solar:["Output fell on a cloudy day and remains low the next clear day.","Compare weather and historical output, review monitoring alerts and request authorised inspection; avoid drawing a cause from one data point."],
 ev:["A customer reports an EV battery warning.","Record the exact warning and conditions, follow manufacturer and workplace safety procedures, and refer diagnosis to trained authorised staff."],
 production:["One station takes twice as long as the others.","Inspect variation, downtime and rework first; trial an approved change and measure both throughput and defect rate."],
 quality:["A defect rises after a supplier batch changes.","Trace affected batches, segregate suspect materials under policy, compare inspection data and work with the supplier to validate the cause."],
 hr:["Two interviewers disagree about a candidate.","Compare evidence against the agreed rubric, resolve missing evidence through a consistent follow-up and document assessment criteria."],
 bank:["A product has attractive benefits but an ongoing minimum balance requirement.","Explain eligibility, recurring costs and alternatives in plain language; allow the customer time to decide without pressure."],
 insurance:["A claim is delayed because two documents disagree.","Explain the exact mismatch, request the approved supporting document, record follow-up and refer the decision to authorised reviewers."],
 fintech:["A customer sees a debit but the merchant has no confirmation.","Use the transaction reference, check authorised settlement records, escalate unresolved discrepancies and avoid promising a refund time before verification."],
 analyst:["Two departments request different versions of a report.","Clarify the decisions each report supports, agree shared definitions and document accepted differences before implementation."],
 procurement:["One supplier is 8% cheaper but delivery is unreliable.","Compare total cost, service levels and disruption risk; use measured supplier performance and escalation criteria."],
 pm:["A dependent task slips three days.","Check impact on downstream dates, propose recovery options and update owners, dependencies and revised expectations after agreement."],
 sales:["A prospect asks for a discount before explaining their requirements.","Clarify needs, budget and purchasing timeline; compare suitable options and seek approval for any commercial exception."],
 graphic:["The client wants more text on a small banner.","Prioritise the message hierarchy, propose shorter copy and test legibility at the actual display size."],
 video:["A reel makes sense with sound but not muted.","Add accurate captions, meaningful on-screen context and visible timing. Check readability without sound."],
 writer:["A draft promises guaranteed placement without evidence.","Remove the guarantee, state documented features and explain the limits of the service."],
 journal:["Two credible sources conflict on a claim.","Seek original records or direct confirmation, attribute discrepancies and update clearly when verified information becomes available."],
 social:["A customer complains publicly about a missed delivery.","Acknowledge the issue, move private details to an appropriate support channel and follow up without deleting legitimate feedback."],
 photo:["A client wants to reuse a photo that includes an identifiable model.","Check the licence and consent scope; obtain the needed permission before reuse or offer an alternative image."],
 ssc:["Your mock score rises but accuracy falls.","Track accuracy and time by topic, revisit errors and practise targeted sets before increasing attempt speed."],
 rail:["A forwarded notice requests payment through a personal account.","Verify the notice through the issuing authority and use only the official application and payment channel stated there."],
 bankexam:["A candidate spends too long on one puzzle.","Set a time budget, skip and revisit when appropriate, and practise identifying question types and reviewing errors."],
 civilservice:["A question contains a claim you cannot verify.","Identify the uncertainty, use relevant established facts, consider alternatives and avoid inventing statistics."],
 publicadmin:["A visitor is missing one required document.","Explain the published requirement, direct them to accepted alternatives if available and document next steps consistently."],
 legal:["An unauthorised caller requests a case document.","Follow the access and confidentiality procedure, verify authorisation and escalate the request rather than releasing the file."],
 nurse:["A simulated handover lacks an important observation.","Flag the gap and seek clarification from the responsible clinician according to local handover procedure; avoid inventing the missing detail."],
 pharma:["A package label differs from the inventory record.","Quarantine the item according to workplace policy, avoid dispensing it and report the discrepancy to the authorised pharmacist or quality team."],
 research:["A result differs from the initial hypothesis.","Report the result transparently, examine assumptions and methods, discuss uncertainty and document any new exploratory analysis."],
 agri:["Two plots differ in both rainfall and seed variety.","Record possible confounders, avoid attributing the whole difference to one factor and propose a controlled comparison with qualified guidance."]
}
let pathGroup='All', pathOpen='', pathQuery='', pathFilter='All'
function pathProgress(){return studyData().careerPaths??={}}
function pathSaved(){return studyData().savedCareerPaths??=[]}
function pathDrafts(){return studyData().careerDrafts??={}}
function pathCount(id){return [1,2,4].filter(bit=>(pathProgress()[id]||0)&bit).length}
function markPath(id,i){
 if(!careerPaths.some(p=>p.id===id)||![0,1,2].includes(i))return
 const progress=pathProgress()
 progress[id]=(progress[id]||0)^(1<<i)
 save()
 render()
}
function togglePath(id){
 if(!careerPaths.some(p=>p.id===id))return
 const saved=pathSaved(),i=saved.indexOf(id)
 if(i>=0)saved.splice(i,1);else saved.push(id)
 save();render()
}
function savePathDraft(id,value){
 if(!careerPaths.some(p=>p.id===id))return
 const draft=String(value).slice(0,1000)
 if(draft.trim())pathDrafts()[id]=draft;else delete pathDrafts()[id]
 save()
 const status=$('#pathDraftStatus')
 if(status)status.textContent=draft.length+'/1000 characters · draft saved'
}
function matchingPaths(){
 const words=pathQuery.trim().toLowerCase().split(/\s+/).filter(Boolean)
 return careerPaths.filter(p=>{
  const text=[p.name,p.group,p.job,p.project,...p.tasks].join(' ').toLowerCase()
  return (pathGroup==='All'||p.group===pathGroup)&&words.every(word=>text.includes(word))&&
  (pathFilter==='All'||pathFilter==='Saved'&&pathSaved().includes(p.id)||pathFilter==='In progress'&&pathCount(p.id)>0&&pathCount(p.id)<3||pathFilter==='Completed'&&pathCount(p.id)===3)
 })
}
function pathCards(rows){
 return rows.map(p=>`<article class="path-card"><button class="path-save ghost" aria-label="${pathSaved().includes(p.id)?'Remove saved':'Save'} ${esc(p.name)}" aria-pressed="${pathSaved().includes(p.id)}" onclick="togglePath('${p.id}')">${pathSaved().includes(p.id)?'★ Saved':'☆ Save'}</button>
 <button class="path-open" onclick="pathOpen='${p.id}';render();window.scrollTo(0,0)"><small>${esc(p.group)}</small><strong>${esc(p.name)}</strong><span>${esc(p.project)}</span><b>${pathCount(p.id)===3?'Complete · Review':pathCount(p.id)?pathCount(p.id)+'/3 tasks · Continue':'Start free'} →</b></button></article>`).join('')||'<p class="path-empty">No matching paths. Try another search or change the filters.</p>'
}
function updatePathResults(){
 const rows=matchingPaths(),grid=$('#pathResults'),status=$('#pathResultCount')
 if(grid)grid.innerHTML=pathCards(rows)
 if(status)status.textContent=rows.length+' of '+careerPaths.length+' career paths'
}
function pathView(){
 const p=careerPaths.find(x=>x.id===pathOpen)
 const flags=id=>pathProgress()[id]||0
 const count=pathCount
 if(!p){
 const groups=['All',...new Set(careerPaths.map(x=>x.group))]
 const rows=matchingPaths(),completed=careerPaths.filter(x=>count(x.id)===3).length,started=careerPaths.filter(x=>count(x.id)>0&&count(x.id)<3).length
 return title('Career paths','Explore '+careerPaths.length+' career options. Build a work sample and practise your interview.')+
 `<div class="path-overview">
 <div><strong>${careerPaths.length}</strong><span>Available paths</span></div>
 <div><strong>${pathSaved().length}</strong><span>Saved</span></div>
 <div><strong>${started}</strong><span>In progress</span></div>
 <div><strong>${completed}</strong><span>Completed</span></div></div>
 <div class="card path-controls"><label>Search careers<input type="search" value="${esc(pathQuery)}" placeholder="Try banking, design, railway…" oninput="pathQuery=this.value;updatePathResults()"></label>
 <label>Category<select onchange="pathGroup=this.value;updatePathResults()">${groups.map(g=>`<option value="${esc(g)}" ${g===pathGroup?'selected':''}>${g==='All'?'All categories':esc(g)}</option>`).join('')}</select></label>
 <label>My progress<select onchange="pathFilter=this.value;updatePathResults()">${['All','Saved','In progress','Completed'].map(f=>`<option value="${f}" ${f===pathFilter?'selected':''}>${f==='All'?'All paths':f}</option>`).join('')}</select></label>
 <button class="ghost" onclick="pathGroup='All';pathFilter='All';pathQuery='';render()">Clear filters</button></div>
 <p id="pathResultCount" role="status" class="path-results-count">${rows.length} of ${careerPaths.length} career paths</p>
 <div id="pathResults" class="path-grid">${pathCards(rows)}</div>`
 }
 const index=jobCatalog.findIndex(x=>x.name===p.job)
 const sample=pathCases[p.id]
 return `<div class="path-detail"><button class="ghost" onclick="pathOpen='';render()">← Career paths</button>
 ${title(esc(p.name),esc(p.project),`<button class="ghost" aria-pressed="${pathSaved().includes(p.id)}" onclick="togglePath('${p.id}')">${pathSaved().includes(p.id)?'★ Saved':'☆ Save path'}</button>`)}
 <section class="card"><h3>Work sample · ${count(p.id)}/3</h3>
 <progress max="3" value="${count(p.id)}"></progress>
 ${p.tasks.map((t,i)=>`<label><input type="checkbox" ${flags(p.id)&(1<<i)?'checked':''} onchange="markPath('${p.id}',${i})">${esc(t)}</label>`).join('')}
 <div class="actions"><button onclick="jobOpen(${index})">Browse related jobs →</button>${btn('Build resume','Resume builder','ghost')}</div></section>
 <section class="card"><h3>Interview warm-up</h3><p>${esc(p.question)}</p>
 <p>Give yourself one minute. Describe the situation, your action and the result.</p>
 <label for="pathDraft" class="path-draft-label">Practise your answer</label>
 <textarea id="pathDraft" class="path-draft" maxlength="1000" rows="5" placeholder="Situation, action, result…" oninput="savePathDraft('${p.id}',this.value)">${esc(pathDrafts()[p.id]||'')}</textarea>
 <p id="pathDraftStatus" role="status" class="path-draft-status">${(pathDrafts()[p.id]||'').length}/1000 characters · drafts save with your study progress</p><p class="path-draft-status">Use fictional examples or anonymised details. Avoid personal or confidential information.</p></section>
 <section class="card path-pro"><h3>Placement Pro · Case practice</h3>
 ${sample?`<p>${esc(sample[0])}</p><details><summary>Compare your answer</summary><p>${esc(sample[1])}</p></details>`:
 `<p>Practise a second scenario for each of the ${careerPaths.length} paths and compare your reasoning with a worked answer.</p>
 <details><summary>Preview a stock case</summary><p>Start with 8 items, receive 5 and sell 4. You count 8. What next?</p><p>Expect 9 items. Recount and check the latest receipts and sales before reporting the missing unit.</p></details>
 <div class="actions">${btn('View Pro options','Subscription','lime')}<button class="ghost" onclick="jobOpen(143)">Earn 30 days with 5 referrals</button></div>`}
 </section></div>`
}
icons['Career paths']='↗'
sections[0][1].splice(2,0,'Career paths')
features.splice(1,0,['↗','Career paths','Build a work sample across '+careerPaths.length+' career paths, from government exams to creative work.','Career paths'])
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
// Marketing links can open the catalogue without signing in.
if(typeof location!=='undefined'&&location.hash.startsWith('#career-paths')){
 const id=location.hash.split('/')[1]
 page='Career paths'
 if(careerPaths.some(p=>p.id===id))pathOpen=id
}
render()
