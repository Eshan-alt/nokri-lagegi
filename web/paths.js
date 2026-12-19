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

// Career-specific lessons and quizzes are available to everyone.
const pathLessons = {
 "office": {
  "skills": [
   [
    "Data validation",
    "Restrict dates and status values so records remain consistent."
   ],
   [
    "Deduplication",
    "Compare stable identifiers and supporting fields before merging records."
   ],
   [
    "Handover",
    "Summarise open items, next owners and deadlines in a shared register."
   ]
  ],
  "question": "A contact sheet has the same name on two rows. What should you do?",
  "options": [
   "Compare identifiers and source records",
   "Delete the newer row immediately",
   "Merge both without checking"
  ],
  "feedback": "Names can be shared; verify the identity against reliable records first."
 },
 "service": {
  "skills": [
   [
    "Active listening",
    "Restate the issue in your own words before proposing a solution."
   ],
   [
    "Escalation",
    "Send unresolved cases to the responsible team with the relevant context."
   ],
   [
    "Service level",
    "A defined response or resolution target guides when to follow up."
   ]
  ],
  "question": "A caller is angry about an unresolved ticket. What is your next step?",
  "options": [
   "Acknowledge the issue and check the ticket history",
   "Promise compensation without authority",
   "Transfer the caller without context"
  ],
  "feedback": "Acknowledgement and a complete case history reduce repeat work and unrealistic promises."
 },
 "retail": {
  "skills": [
   [
    "Needs discovery",
    "Ask what the customer intends to do, their budget and constraints."
   ],
   [
    "Product comparison",
    "Compare relevant features and total cost against the stated need."
   ],
   [
    "Stock accuracy",
    "Keep displayed availability aligned with recorded and counted inventory."
   ]
  ],
  "question": "A cheaper product meets every stated customer need. What should you recommend?",
  "options": [
   "Explain both options and recommend the suitable one",
   "Always sell the expensive item",
   "Claim the cheaper item is unavailable"
  ],
  "feedback": "Transparent recommendations build trust and match actual requirements."
 },
 "hotel": {
  "skills": [
   [
    "Reservation record",
    "Capture dates, room type, guest preferences and confirmation reference."
   ],
   [
    "Service recovery",
    "Resolve a service failure through approved practical alternatives and follow-up."
   ],
   [
    "Shift handover",
    "Transfer outstanding guest needs and operational issues to the next team."
   ]
  ],
  "question": "A guest's booking details differ from the front desk record. What should happen first?",
  "options": [
   "Verify the confirmation and reservation reference",
   "Charge for a new room immediately",
   "Assume the guest is mistaken"
  ],
  "feedback": "Review available records before offering an approved resolution."
 },
 "trade": {
  "skills": [
   [
    "Tool register",
    "Track tool identity, condition, checked-out owner and return date."
   ],
   [
    "Work instruction",
    "Follow the approved task sequence and required supervision for the workplace."
   ],
   [
    "Defect report",
    "Describe a defect, location and observed condition without guessing its cause."
   ]
  ],
  "question": "An unfamiliar machine needs maintenance. How should a trainee respond?",
  "options": [
   "Stop and request guidance from authorised staff",
   "Try random controls",
   "Remove covers before asking"
  ],
  "feedback": "Workplace equipment requires appropriate training, authorisation and safe procedures."
 },
 "ops": {
  "skills": [
   [
    "Stock balance",
    "Opening units plus receipts minus issues gives the expected closing quantity."
   ],
   [
    "Cycle count",
    "Count selected stock periodically and compare it with inventory records."
   ],
   [
    "Dispatch traceability",
    "Link shipments to order and item IDs so discrepancies can be investigated."
   ]
  ],
  "question": "Opening stock is 45, receipts 12 and issues 20. Expected stock?",
  "options": [
   "37",
   "57",
   "33"
  ],
  "feedback": "45 plus 12 minus 20 equals 37."
 },
 "apprentice": {
  "skills": [
   [
    "Learning objective",
    "Define one observable skill to practise under supervision."
   ],
   [
    "Training log",
    "Record assigned activities, feedback and evidence of progress."
   ],
   [
    "Eligibility check",
    "Compare training qualifications with the current official vacancy notice."
   ]
  ],
  "question": "A vacancy asks for a qualification you do not hold. What should you do?",
  "options": [
   "Check official eligibility before applying",
   "Invent a certificate",
   "Assume every qualification is equivalent"
  ],
  "feedback": "Use published eligibility and ask the issuing authority about permitted equivalents."
 },
 "clinic": {
  "skills": [
   [
    "Appointment scheduling",
    "Allocate time slots with enough time and avoid conflicting bookings."
   ],
   [
    "Confidentiality",
    "Restrict personal records to authorised people and approved purposes."
   ],
   [
    "Referral workflow",
    "Record referral status and clarify the next administrative action."
   ]
  ],
  "question": "Two appointments occupy the same slot. What should the receptionist do?",
  "options": [
   "Check availability and arrange an approved reschedule privately",
   "Post both patient names publicly",
   "Automatically delete one booking"
  ],
  "feedback": "Resolve conflicts through the approved scheduling process while respecting confidentiality."
 },
 "accounts": {
  "skills": [
   [
    "Invoice",
    "An itemised request for payment that records amounts and reference details."
   ],
   [
    "Reconciliation",
    "Match related financial records and identify unresolved differences."
   ],
   [
    "Aging report",
    "Group outstanding amounts by how long they have been unpaid."
   ]
  ],
  "question": "An invoice is ₹8,000 and an identified receipt is ₹5,000. Outstanding amount?",
  "options": [
   "₹3,000",
   "₹13,000",
   "₹5,000"
  ],
  "feedback": "The matched receipt reduces the outstanding balance by ₹5,000."
 },
 "data": {
  "skills": [
   [
    "Conversion rate",
    "Orders divided by visits measures the proportion of visits resulting in orders."
   ],
   [
    "Missing data",
    "An unknown value must be distinguished from a measured zero."
   ],
   [
    "Aggregation",
    "Summarise records by a defined grouping while preserving relevant denominators."
   ]
  ],
  "question": "40 orders from 800 visits equals what conversion rate?",
  "options": [
   "5%",
   "20%",
   "50%"
  ],
  "feedback": "40 divided by 800 is 0.05, or 5%."
 },
 "teach": {
  "skills": [
   [
    "Learning outcome",
    "Describe what a learner should be able to demonstrate after a lesson."
   ],
   [
    "Formative assessment",
    "Gather evidence during learning to identify misconceptions."
   ],
   [
    "Scaffolding",
    "Provide temporary support and reduce it as the learner gains independence."
   ]
  ],
  "question": "Most learners repeat a mistake after a lesson. What next?",
  "options": [
   "Use a worked example and a fresh check for understanding",
   "Repeat the grade aloud",
   "Skip the topic without checking"
  ],
  "feedback": "Targeting the misunderstanding and checking transfer helps establish learning."
 },
 "growth": {
  "skills": [
   [
    "Target audience",
    "Specify the group whose need the campaign addresses."
   ],
   [
    "Click-through rate",
    "Clicks divided by impressions measures response to an ad."
   ],
   [
    "Conversion tracking",
    "Measure completion of a defined business action using an appropriate event."
   ]
  ],
  "question": "An ad receives 300 clicks from 10,000 impressions. CTR?",
  "options": [
   "3%",
   "30%",
   "0.3%"
  ],
  "feedback": "300 divided by 10,000 equals 0.03."
 },
 "return": {
  "skills": [
   [
    "Transferable skill",
    "An ability developed in one context that can support a different role."
   ],
   [
    "Work sample",
    "A recent demonstration of ability that can be reviewed by an employer."
   ],
   [
    "Skill gap",
    "A requirement for a target role that you have not yet demonstrated."
   ]
  ],
  "question": "You lack recent experience with a requested tool. What is the best preparation?",
  "options": [
   "Build a small current sample and explain what you learned",
   "Invent a previous job",
   "Hide all past experience"
  ],
  "feedback": "A recent sample demonstrates readiness honestly and gives interviewers something concrete."
 },
 "remote": {
  "skills": [
   [
    "Asynchronous update",
    "Communicate progress, decisions and blockers without requiring a live meeting."
   ],
   [
    "Time zone",
    "Specify a deadline with its zone so distributed teams interpret it consistently."
   ],
   [
    "Documentation",
    "Record decisions and handoffs in a shared place others can access."
   ]
  ],
  "question": "A colleague starts work after you log off. What is most useful?",
  "options": [
   "A written handover with owner and deadline",
   "A missed-call message only",
   "An unexplained file attachment"
  ],
  "feedback": "A clear handover lets the colleague continue independently."
 },
 "solo": {
  "skills": [
   [
    "Scope",
    "Define deliverables, exclusions and expected acceptance criteria."
   ],
   [
    "Milestone",
    "A defined stage with an agreed result or checkpoint."
   ],
   [
    "Change request",
    "A documented request to modify agreed work, timeline or price."
   ]
  ],
  "question": "A client requests extra work outside the agreement. Best response?",
  "options": [
   "Clarify scope and agree revised terms before proceeding",
   "Do unlimited unpaid work",
   "Deliver unrelated work"
  ],
  "feedback": "Written agreement on scope and revisions protects expectations on both sides."
 },
 "student": {
  "skills": [
   [
    "Availability",
    "Identify realistic hours around classes, travel and commitments."
   ],
   [
    "Time blocking",
    "Allocate specific windows for activities and leave room for breaks."
   ],
   [
    "Reliability",
    "Communicate constraints early and honour accepted commitments."
   ]
  ],
  "question": "A shift overlaps a compulsory class. What should you do?",
  "options": [
   "Contact the manager early and offer alternatives",
   "Skip the class without discussion",
   "Ignore the assigned shift"
  ],
  "feedback": "Early communication allows the manager to plan coverage."
 },
 "frontend": {
  "skills": [
   [
    "Semantic HTML",
    "Use elements that describe structure and purpose to browsers and assistive technology."
   ],
   [
    "Responsive design",
    "Adapt layout to different screen sizes without losing content or controls."
   ],
   [
    "Focus management",
    "Keep keyboard focus visible and move it logically during interaction."
   ]
  ],
  "question": "A form error uses only red colour. What improvement is most useful?",
  "options": [
   "Add a descriptive text error connected to the field",
   "Use a brighter red alone",
   "Hide the error until reload"
  ],
  "feedback": "Text and appropriate field association communicate the error beyond colour."
 },
 "backend": {
  "skills": [
   [
    "Input validation",
    "Check request data against constraints before processing it."
   ],
   [
    "Authorisation",
    "Determine whether an authenticated user may access a specific resource."
   ],
   [
    "Idempotency",
    "Ensure repeating an operation with the same key does not produce unintended duplicates."
   ]
  ],
  "question": "A signed-in user requests another user's private task. What must the API check?",
  "options": [
   "Ownership or permission for that task",
   "Only whether a token exists",
   "Only whether the ID is numeric"
  ],
  "feedback": "Authentication alone does not grant access to another user's resource."
 },
 "mobile": {
  "skills": [
   [
    "Local persistence",
    "Keep necessary state on the device for interruption and offline use."
   ],
   [
    "Synchronisation",
    "Reconcile local and remote changes when connectivity returns."
   ],
   [
    "Accessibility label",
    "Provide a readable description for a control without meaningful visible text."
   ]
  ],
  "question": "A user loses connection while editing a task. What is best?",
  "options": [
   "Preserve the edit and show its sync status",
   "Discard the edit silently",
   "Show a success message before saving"
  ],
  "feedback": "Retaining unsynced work and reporting status prevents misleading feedback."
 },
 "qa": {
  "skills": [
   [
    "Test case",
    "Document input, preconditions, steps and expected outcome."
   ],
   [
    "Boundary value",
    "A value at or just outside a permitted range tests edge behaviour."
   ],
   [
    "Regression testing",
    "Recheck existing functions after a change to catch unintended breakage."
   ]
  ],
  "question": "A field accepts 1 to 10. Which set covers the boundaries?",
  "options": [
   "0, 1, 10, 11",
   "4, 5, 6, 7",
   "2, 3, 7, 8"
  ],
  "feedback": "Boundary tests exercise just outside and inside both limits."
 },
 "cloud": {
  "skills": [
   [
    "Continuous integration",
    "Automatically build and test code changes before integration."
   ],
   [
    "Health check",
    "Test a service signal that helps determine whether it can receive traffic."
   ],
   [
    "Rollback",
    "Restore a known good release when agreed failure conditions are met."
   ]
  ],
  "question": "A new release fails its health check. What is the appropriate action?",
  "options": [
   "Pause or roll back according to the release procedure",
   "Ignore the signal",
   "Disable all monitoring permanently"
  ],
  "feedback": "Health checks guide safe rollout decisions and recovery."
 },
 "security": {
  "skills": [
   [
    "Least privilege",
    "Grant only the access necessary for a task."
   ],
   [
    "Phishing",
    "A deceptive message attempts to trick someone into disclosing data or taking unsafe action."
   ],
   [
    "Incident response",
    "Follow the authorised process to contain, report and investigate a suspected incident."
   ]
  ],
  "question": "An unexpected message asks for a company password. What should you do?",
  "options": [
   "Report it and verify through an independent approved channel",
   "Reply with credentials",
   "Open links to see if they are real"
  ],
  "feedback": "Independent verification and approved reporting reduce exposure."
 },
 "ai": {
  "skills": [
   [
    "Training set",
    "Examples used to fit a model's parameters."
   ],
   [
    "Validation set",
    "Separate examples used to evaluate or tune model choices."
   ],
   [
    "Recall",
    "True positives divided by all actual positives measures how many positives were found."
   ]
  ],
  "question": "A model finds 8 of 10 real positive examples. Recall?",
  "options": [
   "80%",
   "20%",
   "100%"
  ],
  "feedback": "Recall is 8 divided by 10, or 80%."
 },
 "ux": {
  "skills": [
   [
    "User journey",
    "Map the sequence of steps a user takes towards a goal."
   ],
   [
    "Usability test",
    "Observe people completing tasks with a prototype to discover friction."
   ],
   [
    "Information hierarchy",
    "Arrange content by importance so users know what to read and do first."
   ]
  ],
  "question": "Users cannot find the primary action. What should you try?",
  "options": [
   "Test a clearer action label and placement",
   "Add more equally prominent actions",
   "Remove the action entirely"
  ],
  "feedback": "A clear hierarchy helps people identify the next action."
 },
 "mechanical": {
  "skills": [
   [
    "Material selection",
    "Compare properties, environment, manufacturability and cost against requirements."
   ],
   [
    "Tolerance",
    "The permitted variation in a specified dimension."
   ],
   [
    "Verification",
    "Compare a design or sample with documented requirements using approved methods."
   ]
  ],
  "question": "A component drawing specifies a tolerance. What does it describe?",
  "options": [
   "Allowed dimensional variation",
   "The total project budget",
   "The number of operators"
  ],
  "feedback": "Tolerance limits allowable deviation from a specified dimension."
 },
 "civil": {
  "skills": [
   [
    "Quantity takeoff",
    "Calculate material quantities from drawings and defined measurement rules."
   ],
   [
    "Revision control",
    "Identify current approved drawing versions and retain change history."
   ],
   [
    "Bill of quantities",
    "An itemised description and quantity schedule for construction work."
   ]
  ],
  "question": "A newer drawing changes wall dimensions. What should happen to the quantity sheet?",
  "options": [
   "Recalculate after confirming the approved revision",
   "Keep all old quantities unquestioned",
   "Guess the difference"
  ],
  "feedback": "Approved dimensions should drive quantities and documented changes."
 },
 "electrical": {
  "skills": [
   [
    "Schematic",
    "A symbolic representation of electrical connections and components."
   ],
   [
    "Isolation",
    "Authorised procedures separate equipment from hazardous energy before work."
   ],
   [
    "Rating",
    "A documented equipment limit under specified operating conditions."
   ]
  ],
  "question": "A schematic and a panel label disagree. What is the safe response?",
  "options": [
   "Stop and refer the discrepancy for authorised verification",
   "Energise the equipment to check",
   "Ignore the label"
  ],
  "feedback": "Conflicting documentation requires approved verification before work."
 },
 "electronics": {
  "skills": [
   [
    "Signal range",
    "The expected minimum and maximum values of a measured signal."
   ],
   [
    "Sampling",
    "Collect measurements at defined time intervals."
   ],
   [
    "Error state",
    "An explicit state that represents invalid input or device failure."
   ]
  ],
  "question": "A sensor returns a value outside its documented range. Best response in simulation?",
  "options": [
   "Flag it as invalid and test error handling",
   "Treat every value as normal",
   "Replace it with a random number"
  ],
  "feedback": "Explicit validation prevents invalid measurements from looking trustworthy."
 },
 "solar": {
  "skills": [
   [
    "Energy yield",
    "Total energy generated during a defined interval, commonly recorded in kWh."
   ],
   [
    "Baseline",
    "Reference output under documented conditions for comparison."
   ],
   [
    "Performance monitoring",
    "Review measured output and alerts to identify changes for investigation."
   ]
  ],
  "question": "Output drops after heavy cloud cover. What should you compare?",
  "options": [
   "Weather conditions and historical readings",
   "Only the installation date",
   "Unrelated room temperature"
  ],
  "feedback": "Generation varies with sunlight and conditions, so contextual comparison matters."
 },
 "ev": {
  "skills": [
   [
    "Service intake",
    "Document reported symptoms, context and vehicle identification for a service team."
   ],
   [
    "Diagnostic code",
    "A recorded indication that requires interpretation using approved documentation."
   ],
   [
    "Safety escalation",
    "Refer suspected hazards to appropriately trained personnel under workplace procedures."
   ]
  ],
  "question": "A customer reports a battery warning. What should an intake worker do?",
  "options": [
   "Record the warning and refer to authorised technicians",
   "Open the battery pack immediately",
   "Dismiss the warning"
  ],
  "feedback": "Battery-related faults require trained staff and manufacturer-approved procedures."
 },
 "production": {
  "skills": [
   [
    "Cycle time",
    "Time required to complete one defined process cycle."
   ],
   [
    "Bottleneck",
    "The stage that constrains overall throughput."
   ],
   [
    "Rework",
    "Additional processing needed to correct an item that misses requirements."
   ]
  ],
  "question": "One stage processes 10 units/hour while others process 20. Which constrains output?",
  "options": [
   "The 10-unit stage",
   "The fastest stage",
   "No stage"
  ],
  "feedback": "The slowest stage sets the capacity of a simple sequential process."
 },
 "quality": {
  "skills": [
   [
    "Inspection criterion",
    "A documented condition an item must satisfy."
   ],
   [
    "Traceability",
    "Connect items or batches to relevant records and process history."
   ],
   [
    "Corrective action",
    "Address a confirmed cause of a nonconformity and verify effectiveness."
   ]
  ],
  "question": "A batch fails a required inspection. What should an inspector do?",
  "options": [
   "Record and segregate according to the approved process",
   "Mark it approved without evidence",
   "Erase failed results"
  ],
  "feedback": "Traceable records and approved containment support quality decisions."
 },
 "hr": {
  "skills": [
   [
    "Job analysis",
    "Identify responsibilities and skills necessary for a role."
   ],
   [
    "Structured interview",
    "Use consistent role-related questions and scoring criteria."
   ],
   [
    "Evidence-based scoring",
    "Assess job-relevant responses against a defined rubric."
   ]
  ],
  "question": "Two applicants answer the same question differently. Best evaluation method?",
  "options": [
   "Score evidence against the same rubric",
   "Choose based on unrelated personal traits",
   "Change criteria for each person"
  ],
  "feedback": "Consistent job-related criteria reduce arbitrary judgments."
 },
 "bank": {
  "skills": [
   [
    "Service disclosure",
    "Explain account fees, features and terms clearly before a decision."
   ],
   [
    "Needs assessment",
    "Understand a customer's stated goals and constraints."
   ],
   [
    "Escalation",
    "Refer complaints or uncertain terms to authorised support channels."
   ]
  ],
  "question": "A customer is unsure about a recurring fee. What should you do?",
  "options": [
   "Explain the applicable published fee and alternatives",
   "Hide it until after signup",
   "Promise an unofficial waiver"
  ],
  "feedback": "Transparent disclosure supports informed choice."
 },
 "insurance": {
  "skills": [
   [
    "Policy document",
    "Defines coverage, conditions, exclusions and procedures for a contract."
   ],
   [
    "Claim reference",
    "A stable identifier used to track correspondence and review status."
   ],
   [
    "Document verification",
    "Check completeness and consistency via approved processes."
   ]
  ],
  "question": "A claim file lacks a required document. Best response?",
  "options": [
   "Explain the missing item and approved submission route",
   "Guarantee approval immediately",
   "Publish the claimant's details"
  ],
  "feedback": "A clear request and privacy-conscious review support the authorised decision process."
 },
 "fintech": {
  "skills": [
   [
    "Transaction reference",
    "A unique identifier linking a payment to records."
   ],
   [
    "Settlement",
    "Reconciliation and transfer of funds through the applicable payment process."
   ],
   [
    "Exception queue",
    "A list of unmatched or unresolved records requiring investigation."
   ]
  ],
  "question": "A debit and settlement record share the same reference but amounts differ. What next?",
  "options": [
   "Flag the mismatch for authorised review",
   "Mark both as matched",
   "Create a fake settlement record"
  ],
  "feedback": "Amount discrepancies require investigation rather than forced matching."
 },
 "analyst": {
  "skills": [
   [
    "Stakeholder",
    "A person or group affected by a solution or decision."
   ],
   [
    "User story",
    "A concise description of a user's goal and benefit."
   ],
   [
    "Acceptance criteria",
    "Observable conditions that a result must meet to be accepted."
   ]
  ],
  "question": "A requirement says 'make search better'. What is missing?",
  "options": [
   "Measurable acceptance criteria",
   "A longer title",
   "An unrelated design choice"
  ],
  "feedback": "Testable criteria clarify what improvement means."
 },
 "procurement": {
  "skills": [
   [
    "Lead time",
    "Time between ordering and receiving an item or service."
   ],
   [
    "Total cost",
    "The sum of relevant item, delivery and other applicable costs."
   ],
   [
    "Supplier scorecard",
    "Track supplier performance against agreed criteria such as quality and delivery."
   ]
  ],
  "question": "Supplier A quotes ₹100 plus ₹15 delivery; B ₹110 including delivery. Lower total?",
  "options": [
   "Supplier B",
   "Supplier A",
   "Both cost the same"
  ],
  "feedback": "A totals ₹115; B totals ₹110."
 },
 "pm": {
  "skills": [
   [
    "Dependency",
    "A task or milestone that relies on another activity or outcome."
   ],
   [
    "Risk register",
    "Document uncertain events, impact, owners and mitigation actions."
   ],
   [
    "Status report",
    "Summarise progress, blockers, next actions and decisions required."
   ]
  ],
  "question": "Task B cannot start until Task A finishes. A slips. What should you inspect?",
  "options": [
   "Impact on B and other dependent milestones",
   "Only the colour of the chart",
   "Unrelated completed tasks"
  ],
  "feedback": "Dependencies reveal how schedule changes propagate."
 },
 "sales": {
  "skills": [
   [
    "Discovery question",
    "A question that helps understand the buyer's need and constraints."
   ],
   [
    "Qualification",
    "Assess whether a lead aligns with the offering and buying process."
   ],
   [
    "Pipeline stage",
    "A documented step in the sales process with specific exit criteria."
   ]
  ],
  "question": "A prospect asks for a demo but has not described the problem. Best approach?",
  "options": [
   "Ask discovery questions before tailoring the demo",
   "Guarantee results",
   "Send an unrelated price list"
  ],
  "feedback": "Discovery helps demonstrate relevant value without unsupported promises."
 },
 "graphic": {
  "skills": [
   [
    "Visual hierarchy",
    "Use size, contrast and spacing to direct attention to important information."
   ],
   [
    "Alignment",
    "Arrange elements against shared guides for a coherent layout."
   ],
   [
    "Contrast",
    "Create visible differences between elements to support readability."
   ]
  ],
  "question": "Small text blends into a background image. Best fix?",
  "options": [
   "Increase readability with sufficient contrast and spacing",
   "Add more text",
   "Use the same colour as the image"
  ],
  "feedback": "Readable text requires clear visual separation from its background."
 },
 "video": {
  "skills": [
   [
    "Storyboard",
    "Sequence planned shots and content before editing."
   ],
   [
    "Caption",
    "Text representation of spoken words and relevant audio information."
   ],
   [
    "Aspect ratio",
    "The proportional relationship between frame width and height."
   ]
  ],
  "question": "A video must work in a muted feed. What is essential?",
  "options": [
   "Readable accurate captions and meaningful visuals",
   "A louder soundtrack only",
   "Unlabelled dialogue clips"
  ],
  "feedback": "Captions and clear visuals communicate meaning without sound."
 },
 "writer": {
  "skills": [
   [
    "Audience intent",
    "Understand what the intended reader wants to learn or accomplish."
   ],
   [
    "Evidence",
    "Reliable information supporting a specific factual claim."
   ],
   [
    "Call to action",
    "A clear request that guides the reader to a next step."
   ]
  ],
  "question": "A marketing draft claims guaranteed results without proof. What should you do?",
  "options": [
   "Replace the claim with accurate supported benefits",
   "Add more exclamation marks",
   "Repeat the guarantee"
  ],
  "feedback": "Honest claims help readers make informed decisions."
 },
 "journal": {
  "skills": [
   [
    "Primary source",
    "Original evidence such as a document, dataset or direct statement."
   ],
   [
    "Attribution",
    "Identify the source of a statement or claim."
   ],
   [
    "Correction",
    "Clearly update an inaccurate report and explain the relevant change."
   ]
  ],
  "question": "A source makes an unverified allegation. How should it be handled?",
  "options": [
   "Seek corroboration and clearly attribute any reported allegation",
   "Publish it as established fact",
   "Invent another source"
  ],
  "feedback": "Verification and attribution distinguish allegations from confirmed facts."
 },
 "social": {
  "skills": [
   [
    "Content pillar",
    "A recurring subject that supports an audience and brand goal."
   ],
   [
    "Engagement",
    "Interactions with content, such as comments or clicks, defined for a metric."
   ],
   [
    "Moderation policy",
    "Consistent rules for handling harmful content and legitimate feedback."
   ]
  ],
  "question": "A post gets many likes but few website visits. What does this establish?",
  "options": [
   "Strong likes do not establish website conversion",
   "Every liker purchased",
   "The campaign must have no value"
  ],
  "feedback": "Engagement and conversion are different measurements."
 },
 "photo": {
  "skills": [
   [
    "Shot list",
    "A planned sequence of images needed for a project."
   ],
   [
    "Exposure",
    "The amount of light recorded in an image, affected by capture settings."
   ],
   [
    "Usage rights",
    "Permission and licensing determine which uses of an image are authorised."
   ]
  ],
  "question": "A client wants a photo reused in a new campaign. What should be checked?",
  "options": [
   "The applicable licence and consent",
   "Only file size",
   "Whether the filename is short"
  ],
  "feedback": "Permission for one use does not automatically cover another."
 },
 "ssc": {
  "skills": [
   [
    "Syllabus map",
    "Organise topics from the official current notice into a study checklist."
   ],
   [
    "Error log",
    "Track incorrect answers and classify the reason for each error."
   ],
   [
    "Timed practice",
    "Solve a set within a defined time and review accuracy afterwards."
   ]
  ],
  "question": "You repeatedly miss ratio questions. Best next study step?",
  "options": [
   "Review error patterns and practise targeted ratio problems",
   "Avoid ratios completely",
   "Only attempt full mocks faster"
  ],
  "feedback": "Targeted revision addresses the observed weakness."
 },
 "rail": {
  "skills": [
   [
    "Official notice",
    "A recruitment authority's published announcement defines application requirements."
   ],
   [
    "Document checklist",
    "List records needed for application and verification according to the notice."
   ],
   [
    "Deadline tracking",
    "Record official dates alongside source and last verification time."
   ]
  ],
  "question": "A social post claims dates changed. What should you check?",
  "options": [
   "The official recruitment authority notice",
   "Only the comments",
   "A payment request in the post"
  ],
  "feedback": "The issuing authority is the reliable source for changed dates."
 },
 "bankexam": {
  "skills": [
   [
    "Reasoning pattern",
    "An underlying relationship or rule used to solve a question."
   ],
   [
    "Section pacing",
    "Allocate time by section while monitoring accuracy."
   ],
   [
    "Review queue",
    "List errors to revisit using the correct reasoning method."
   ]
  ],
  "question": "A mock has one time-consuming puzzle. What is a useful strategy?",
  "options": [
   "Follow a time budget and revisit later if allowed",
   "Spend the entire test on it",
   "Guess every other answer"
  ],
  "feedback": "Pacing helps distribute effort according to exam rules."
 },
 "civilservice": {
  "skills": [
   [
    "Issue framing",
    "Define the policy problem and stakeholders before proposing measures."
   ],
   [
    "Evidence synthesis",
    "Combine relevant sources while preserving disagreements and limitations."
   ],
   [
    "Trade-off",
    "A choice involves competing benefits, costs or constraints."
   ]
  ],
  "question": "A policy answer has competing objectives. Best structure?",
  "options": [
   "Explain trade-offs and evidence before a conclusion",
   "State only an unsupported slogan",
   "Invent statistics"
  ],
  "feedback": "A structured response presents evidence, perspectives and limitations."
 },
 "publicadmin": {
  "skills": [
   [
    "Service standard",
    "A published requirement or target describing how requests are handled."
   ],
   [
    "Case register",
    "Track requests, dates, status and responsible office."
   ],
   [
    "Record integrity",
    "Maintain accurate records and log authorised changes."
   ]
  ],
  "question": "A request lacks a document listed by the authority. What should happen?",
  "options": [
   "Explain the published requirement and approved options",
   "Change requirements for that visitor",
   "Delete the request quietly"
  ],
  "feedback": "Consistent transparent handling supports fair public service."
 },
 "legal": {
  "skills": [
   [
    "Case index",
    "A structured list of case documents, identifiers and dates."
   ],
   [
    "Confidentiality",
    "Limit access to records under applicable rules and authorisation."
   ],
   [
    "Chronology",
    "Arrange events by date and identify the source for each entry."
   ]
  ],
  "question": "A date in a case summary cannot be verified. What should you do?",
  "options": [
   "Mark it uncertain and refer to source records",
   "Invent a date",
   "Present it as confirmed"
  ],
  "feedback": "A reliable chronology distinguishes verified details from gaps."
 },
 "nurse": {
  "skills": [
   [
    "Handover structure",
    "Organise essential information for communication between authorised care team members."
   ],
   [
    "Documentation integrity",
    "Record observations accurately and identify missing information."
   ],
   [
    "Escalation",
    "Raise uncertainty or concerns to the responsible qualified supervisor according to policy."
   ]
  ],
  "question": "A simulated handover is missing a critical record. Best action?",
  "options": [
   "Flag the gap and ask the responsible clinician",
   "Guess the missing information",
   "Copy unrelated records"
  ],
  "feedback": "Missing clinical information should be clarified through the responsible team."
 },
 "pharma": {
  "skills": [
   [
    "Batch traceability",
    "Connect a product record to its batch identifier and relevant inventory data."
   ],
   [
    "Expiry tracking",
    "Identify documented expiry dates and flag products requiring authorised review."
   ],
   [
    "Discrepancy report",
    "Record a mismatch and refer it through the approved quality process."
   ]
  ],
  "question": "A stock label differs from the recorded batch. Best action?",
  "options": [
   "Report and segregate per approved procedure",
   "Change the label to match",
   "Dispense without review"
  ],
  "feedback": "Batch discrepancies must be handled through authorised processes."
 },
 "research": {
  "skills": [
   [
    "Research question",
    "A focused question defining what an investigation aims to examine."
   ],
   [
    "Methodology",
    "A transparent description of how evidence is collected and analysed."
   ],
   [
    "Limitation",
    "A constraint affecting the interpretation or generalisability of findings."
   ]
  ],
  "question": "A study outcome conflicts with the hypothesis. Best reporting practice?",
  "options": [
   "Report it accurately and discuss limitations",
   "Exclude the result silently",
   "Change the outcome"
  ],
  "feedback": "Transparent reporting preserves evidence and supports further inquiry."
 },
 "agri": {
  "skills": [
   [
    "Field observation",
    "A recorded measurement or note linked to a plot, date and method."
   ],
   [
    "Confounding variable",
    "A factor that may affect a comparison alongside the variable of interest."
   ],
   [
    "Data quality",
    "Check completeness, measurement consistency and provenance."
   ]
  ],
  "question": "Two plots differ in both rainfall and crop variety. What can you conclude?",
  "options": [
   "The effects cannot be separated from this comparison alone",
   "Only variety caused the difference",
   "Only rainfall caused the difference"
  ],
  "feedback": "Multiple changing factors prevent a confident causal attribution."
 }
}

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
const pathChallenges = {
 "office": "Build a fictional 20-record register with duplicate IDs, invalid dates and missing owners. Produce a clean version and an exception log that explains each correction.",
 "service": "Build a five-ticket support queue including priority, owner, promised update and escalation reason. Draft two empathetic replies and assess whether each provides a clear next step.",
 "retail": "Create a product comparison for three fictional shopper profiles. Include a budget, feature trade-offs, returns assumptions and an ethical recommendation for each.",
 "hotel": "Prepare a fictional occupancy sheet and handle three arrival exceptions. Deliver a desk handover with owner, deadline, guest preference and unresolved questions.",
 "trade": "Create a simulated workshop inspection register covering tools, visual defects and escalation. Include a sample maintenance handover without performing physical repairs.",
 "ops": "Reconcile a fictional ten-SKU inventory with partial deliveries and returns. Deliver a variance report with possible causes and a review checklist.",
 "apprentice": "Select two genuine notices independently and prepare an anonymised comparison of eligibility, training goals and application steps. Mark uncertain facts for verification.",
 "clinic": "Create a fictional clinic reception schedule with cancellations, overlaps and incomplete referrals. Produce a privacy-conscious handover and escalation log.",
 "accounts": "Prepare an eight-invoice practice ledger with partial receipts and a credit note. Show the matched balance, unresolved exceptions and an aging summary.",
 "data": "Build a spreadsheet dashboard from fictional daily visits, orders and channel data. Compare channel rates, flag missing values and write a limitations statement.",
 "teach": "Design a three-part micro-lesson with an objective, worked example, two misconception checks and a short exit ticket. Explain how to adapt based on the results.",
 "growth": "Draft a fictional campaign with two creative variants, audience hypothesis, sample spend and conversion data. Compare cost per conversion and describe the experiment limitations.",
 "return": "Write a career-return portfolio containing a strengths map, two current work samples, a learning plan and a concise honest introduction.",
 "remote": "Simulate a distributed project across three time zones. Prepare weekly updates, a decision log and a handover that resolves a blocked dependency.",
 "solo": "Create a fictional client proposal including deliverables, two milestones, revision limits and acceptance criteria. Draft a response to a change request.",
 "student": "Build a two-week study and shift schedule including exam preparation. Resolve two fictional schedule conflicts and explain your availability message.",
 "frontend": "Build a responsive prototype with accessible inputs, empty states and keyboard navigation. Document three tested viewport sizes and two accessibility fixes.",
 "backend": "Design an API for an order queue with validation, ownership and idempotent updates. Produce a route table, error examples and six tests including retries.",
 "mobile": "Prototype offline editing, loading, failure and conflict screens. Write test cases for reconnection, interrupted saves and small displays.",
 "qa": "Create a test matrix for a fictional booking app with positive, negative and boundary cases. Write two defect reports and a regression checklist.",
 "cloud": "Create a sample CI/CD design with validation stages, monitoring signals, staged rollout and rollback criteria. Simulate a failed release and document recovery.",
 "security": "Prepare a defensive access-review table and simulated phishing incident report using fictional information. Define evidence to preserve and responsibilities for escalation.",
 "ai": "Evaluate a small fictional classifier using a confusion matrix, precision and recall. Compare two models and state why the sample is insufficient for production decisions.",
 "ux": "Design alternative booking flow wireframes and run a small usability exercise. Record observed problems, prioritise them by impact and explain your revision.",
 "mechanical": "Review a fictional component drawing and material comparison. List tolerance assumptions, failure concerns and questions for an authorised engineering reviewer.",
 "civil": "Develop a fictional room quantity estimate with unit conversions, exclusions and a revised drawing. Compare two versions and create a review log.",
 "electrical": "Create a paper-only training schematic interpretation report with component symbols, documented ratings and questions for qualified reviewers; do not operate equipment.",
 "electronics": "Design a simulated sensor control flow with normal, out-of-range and missing samples. Provide pseudocode, test inputs and expected status messages.",
 "solar": "Analyse fictional weekly generation and weather records. Identify two anomalies, present an output chart and propose questions for authorised maintenance staff.",
 "ev": "Create a simulated service workflow for three customer reports. Capture symptoms, priority and authorised handoff without attempting vehicle diagnostics.",
 "production": "Create a fictional production table with times, downtime and defects. Compare throughput before and after a proposed change while preserving quality checks.",
 "quality": "Create a defect Pareto-style table and batch trace log for sample items. Draft a corrective-action investigation with evidence and follow-up checks.",
 "hr": "Prepare a fictional job description, competency rubric and structured interview plan. Assess sample responses using evidence and document any missing information.",
 "bank": "Create a fictional account-comparison guide with stated fees and assumptions. Draft a clear complaint escalation and a customer needs questionnaire.",
 "insurance": "Build a mock claims queue with incomplete documents, status and follow-up dates. Draft neutral update messages without deciding eligibility or coverage.",
 "fintech": "Reconcile fictional transactions with failed, reversed and pending cases. Deliver an exception log and status update with no unsupported refund promises.",
 "analyst": "Draft requirements for a fictional service portal. Include six user stories, measurable criteria, a process map and questions to resolve ambiguous requirements.",
 "procurement": "Compare three fictional supplier proposals including delivery, terms and quality risks. Produce a weighted scorecard and justify the recommendation.",
 "pm": "Create a project schedule with six milestones, dependencies and two risks. Simulate a delay and deliver a revised plan and stakeholder update.",
 "sales": "Build a fictional ten-lead pipeline, discovery notes and follow-up plan. Draft an objection response and identify what evidence supports each stage.",
 "graphic": "Create a miniature brand kit and three campaign variants with original content. Check hierarchy, colour contrast, spacing and export specifications.",
 "video": "Plan and edit an original or permitted short video in two aspect ratios. Deliver a shot list, caption file or transcript and an export quality checklist.",
 "writer": "Write a fictional launch page, three email subject lines and an FAQ. Annotate claims, edit for clarity and test two messages against the same goal.",
 "journal": "Prepare a sourced briefing on a public topic with primary records, a fact-check table and correction protocol. Explicitly identify uncertainty.",
 "social": "Build an original two-week fictional content plan including formats, accessible copy and metrics. Draft responses to three moderation scenarios.",
 "photo": "Create a fictional product brief and make a permitted shot set. Present selected images, a contact sheet and a simple usage-rights register.",
 "ssc": "Build a four-week mock revision calendar using a verified official syllabus. Record simulated topic accuracy, weak areas and adjustment criteria.",
 "rail": "Compare two official recruitment notices and develop a fictional applicant readiness tracker. Include eligibility uncertainties and a revision calendar.",
 "bankexam": "Create a four-week reasoning and numerical practice plan. Log sample timing, accuracy and error types, and revise the plan after a mock.",
 "civilservice": "Write two timed policy briefs using verified public sources and a rubric for relevance, evidence, feasibility and balanced reasoning.",
 "publicadmin": "Build a fictional service desk tracker and neutral messages for delayed, complete and incomplete cases. Include escalation owners and a privacy check.",
 "legal": "Create an anonymised simulated case file and document index, chronology and missing-record log. Draft a review checklist for authorised staff.",
 "nurse": "Develop a classroom-only fictional handover exercise with missing administrative fields, escalation cues and a communication rubric. No treatment recommendations.",
 "pharma": "Create a simulated pharmacy inventory file with mismatched batch records and expiry flags. Draft an exception register for a qualified pharmacist or quality team.",
 "research": "Create a short proposal with a research question, source map, ethical considerations, sample design and a plan for documenting uncertainty.",
 "agri": "Analyse fictional field records with missing observations and different conditions. Present a chart, data-quality log and questions for a qualified agricultural specialist."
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
// Keep independent learning progress fields to preserve the existing work-sample checklist.
const pathQuizRuns=Object.create(null)
function pathSkillProgress(){return studyData().careerSkills??={}}
function pathQuizScores(){return studyData().careerQuizScores??={}}
function pathProjectProgress(){return studyData().careerProjects??={}}
function skillCount(id){return [1,2,4].filter(bit=>(pathSkillProgress()[id]||0)&bit).length}
function togglePathSkill(id,i){
 if(!Object.hasOwn(pathLessons,id)||![0,1,2].includes(i))return
 const progress=pathSkillProgress()
 progress[id]=(progress[id]||0)^(1<<i)
 save();render()
}
function pathQuestions(id){
 const lesson=pathLessons[id]
 if(!lesson||!Object.hasOwn(pathLessons,id))return []
 const seed=careerPaths.findIndex(p=>p.id===id)
 const shuffle=(question,options,correct,feedback,n)=>{
  // Rotate choices deterministically, keeping the same correct answer on every render.
  const shift=(seed+n)%options.length
  return {question,options:options.slice(shift).concat(options.slice(0,shift)),correct:(correct-shift+options.length)%options.length,feedback}
 }
 const terms=lesson.skills.map(s=>s[0])
 return [...lesson.skills.map(([term,description],i)=>shuffle('Which concept matches this description? '+description,terms,i,term+' — '+description,i)),shuffle(lesson.question,lesson.options,0,lesson.feedback,3)]
}
function beginPathQuiz(id){
 if(!Object.hasOwn(pathLessons,id))return
 pathQuizRuns[id]={at:0,answers:[]}
 render()
}
function selectPathAnswer(id,choice){
 const run=pathQuizRuns[id],questions=pathQuestions(id)
 if(!run||!Number.isInteger(choice)||choice<0||choice>=3||run.at>=questions.length||run.answers.length!==run.at)return
 run.answers.push(choice)
 if(run.answers.length===questions.length){
  const score=questions.filter((q,i)=>run.answers[i]===q.correct).length
  const previous=pathQuizScores()[id]
  pathQuizScores()[id]={last:score,best:Math.max(score,previous?.best||0),attempts:Math.min((previous?.attempts||0)+1,9999)}
  save()
 }
 render()
}
function nextPathQuestion(id){
 const run=pathQuizRuns[id]
 if(!run||run.answers.length!==run.at+1)return
 run.at++
 render()
}
function pathQuizView(id){
 const questions=pathQuestions(id),run=pathQuizRuns[id],score=pathQuizScores()[id]
 const stats=score?`<p class="path-quiz-stat">Best: ${score.best}/4 · Latest: ${score.last}/4 · Attempts: ${score.attempts}</p>`:'<p>Four questions: three core concepts and one workplace scenario.</p>'
 if(!run)return `<section class="card path-learning-card"><h3>Knowledge check</h3>${stats}<button onclick="beginPathQuiz('${id}')">Start quiz</button></section>`
 if(run.at>=questions.length){
  const correct=questions.filter((q,i)=>run.answers[i]===q.correct).length
  return `<section class="card path-learning-card"><h3>Quiz complete</h3><div class="path-quiz-score"><strong>${correct}/4</strong><span>${correct===4?'All correct! Try applying the concepts to your work sample.':'Review the explanations and practise the concepts again.'}</span></div>${stats}<details><summary>Review every answer</summary><ol class="path-review">${questions.map((q,i)=>`<li><b>${esc(q.question)}</b><p>Your answer: ${esc(q.options[run.answers[i]])} · ${run.answers[i]===q.correct?'Correct':'Incorrect'}</p><p>Correct: ${esc(q.options[q.correct])}. ${esc(q.feedback)}</p></li>`).join('')}</ol></details><button onclick="beginPathQuiz('${id}')">Try again</button></section>`
 }
 const q=questions[run.at],answered=run.answers.length>run.at
 return `<section class="card path-learning-card"><div class="split"><h3>Knowledge check</h3><span class="tag">${run.at+1} / ${questions.length}</span></div><progress max="${questions.length}" value="${run.answers.length}"></progress><p class="path-question">${esc(q.question)}</p><div class="path-options">${q.options.map((option,i)=>`<button class="ghost ${answered&&i===q.correct?'path-correct':answered&&i===run.answers[run.at]?'path-incorrect':''}" ${answered?'disabled':''} onclick="selectPathAnswer('${id}',${i})">${esc(option)}${answered&&i===q.correct?' · Correct answer':answered&&i===run.answers[run.at]?' · Your answer':''}</button>`).join('')}</div>${answered?`<div class="path-explanation" role="status"><strong>${run.answers[run.at]===q.correct?'Correct':'Review this concept'}</strong><p>${esc(q.feedback)}</p></div><button onclick="nextPathQuestion('${id}')">${run.at===questions.length-1?'See results':'Next question'}</button>`:''}</section>`
}
function togglePathProject(id,i){
 if(!hasPro||!Object.hasOwn(pathChallenges,id)||![0,1,2].includes(i))return
 const progress=pathProjectProgress()
 progress[id]=(progress[id]||0)^(1<<i)
 save();render()
}
function pathLearningView(id){
 const lesson=pathLessons[id]
 if(!lesson)return ''
 return `<section class="card path-learning-card"><div class="split"><h3>Learn the essentials</h3><span class="tag">${skillCount(id)}/3 reviewed</span></div><p>Study each concept, recall the meaning, then check it off when you can explain it in your own words.</p><div class="path-flashcards">${lesson.skills.map(([term,description],i)=>`<div class="path-flashcard"><details><summary>${esc(term)}</summary><p>${esc(description)}</p></details><label><input type="checkbox" ${(pathSkillProgress()[id]||0)&(1<<i)?'checked':''} onchange="togglePathSkill('${id}',${i})">I can explain this</label></div>`).join('')}</div></section>`
}
function pathProProject(id){
 if(!hasPro||!Object.hasOwn(pathChallenges,id))return ''
 const flags=pathProjectProgress()[id]||0
 const criteria=['I completed all the deliverables in the brief.','I checked the evidence, calculations or assumptions and recorded limitations.','I can explain my decisions and what I would improve in an interview.']
 return `<section class="card path-learning-card path-pro-project"><div class="split"><h3>Advanced portfolio project</h3><span class="tag">Pro</span></div><p>${esc(pathChallenges[id])}</p><h4>Self-review checklist</h4><p>Use this to assess your own work. Completion is not a professional certification.</p>${criteria.map((c,i)=>`<label><input type="checkbox" ${flags&(1<<i)?'checked':''} onchange="togglePathProject('${id}',${i})">${esc(c)}</label>`).join('')}<p class="path-quiz-stat">${[1,2,4].filter(bit=>flags&bit).length}/3 project checks complete</p></section>`
}
function matchingPaths(){
 const words=pathQuery.trim().toLowerCase().split(/\s+/).filter(Boolean)
 return careerPaths.filter(p=>{
  const text=[p.name,p.group,p.job,p.project,...p.tasks,...pathLessons[p.id].skills.map(skill=>skill[0])].join(' ').toLowerCase()
  return (pathGroup==='All'||p.group===pathGroup)&&words.every(word=>text.includes(word))&&
  (pathFilter==='All'||pathFilter==='Saved'&&pathSaved().includes(p.id)||pathFilter==='In progress'&&pathCount(p.id)>0&&pathCount(p.id)<3||pathFilter==='Completed'&&pathCount(p.id)===3||pathFilter==='Quiz completed'&&Object.hasOwn(pathQuizScores(),p.id))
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
 <div><strong>${completed}</strong><span>Work samples done</span></div><div><strong>${careerPaths.filter(x=>Object.hasOwn(pathQuizScores(),x.id)).length}</strong><span>Quizzes completed</span></div></div>
 <div class="card path-controls"><label>Search careers<input type="search" value="${esc(pathQuery)}" placeholder="Try banking, design, railway…" oninput="pathQuery=this.value;updatePathResults()"></label>
 <label>Category<select onchange="pathGroup=this.value;updatePathResults()">${groups.map(g=>`<option value="${esc(g)}" ${g===pathGroup?'selected':''}>${g==='All'?'All categories':esc(g)}</option>`).join('')}</select></label>
 <label>My progress<select onchange="pathFilter=this.value;updatePathResults()">${['All','Saved','In progress','Completed','Quiz completed'].map(f=>`<option value="${f}" ${f===pathFilter?'selected':''}>${f==='All'?'All paths':f}</option>`).join('')}</select></label>
 <button class="ghost" onclick="pathGroup='All';pathFilter='All';pathQuery='';render()">Clear filters</button></div>
 <p id="pathResultCount" role="status" class="path-results-count">${rows.length} of ${careerPaths.length} career paths</p>
 <div id="pathResults" class="path-grid">${pathCards(rows)}</div>`
 }
 const index=jobCatalog.findIndex(x=>x.name===p.job)
 const sample=hasPro?pathCases[p.id]:null
 return `<div class="path-detail"><button class="ghost" onclick="pathOpen='';render()">← Career paths</button>
 ${title(esc(p.name),esc(p.project),`<button class="ghost" aria-pressed="${pathSaved().includes(p.id)}" onclick="togglePath('${p.id}')">${pathSaved().includes(p.id)?'★ Saved':'☆ Save path'}</button>`)}
 ${pathLearningView(p.id)}
 ${pathQuizView(p.id)}
 <section class="card"><h3>Work sample · ${count(p.id)}/3</h3>
 <progress max="3" value="${count(p.id)}"></progress>
 ${p.tasks.map((t,i)=>`<label><input type="checkbox" ${flags(p.id)&(1<<i)?'checked':''} onchange="markPath('${p.id}',${i})">${esc(t)}</label>`).join('')}
 <div class="actions"><button onclick="jobOpen(${index})">Browse related jobs →</button>${btn('Build resume','Resume builder','ghost')}${btn('Career tools','Career tools','ghost')}</div></section>
 <section class="card"><h3>Interview warm-up</h3><p>${esc(p.question)}</p>
 <p>Give yourself one minute. Describe the situation, your action and the result.</p>
 <label for="pathDraft" class="path-draft-label">Practise your answer</label>
 <textarea id="pathDraft" class="path-draft" maxlength="1000" rows="5" placeholder="Situation, action, result…" oninput="savePathDraft('${p.id}',this.value)">${esc(pathDrafts()[p.id]||'')}</textarea>
 <p id="pathDraftStatus" role="status" class="path-draft-status">${(pathDrafts()[p.id]||'').length}/1000 characters · drafts save with your study progress</p><p class="path-draft-status">Use fictional examples or anonymised details. Avoid personal or confidential information.</p></section>
 ${pathProProject(p.id)}
 <section class="card path-pro"><h3>Placement Pro · Case practice</h3>
 ${sample?`<p>${esc(sample[0])}</p><details><summary>Compare your answer</summary><p>${esc(sample[1])}</p></details>`:
 `<p>Unlock an additional interview scenario with worked reasoning and an advanced role-specific portfolio project for all ${careerPaths.length} paths.</p>
 <details><summary>Preview a stock case</summary><p>Start with 8 items, receive 5 and sell 4. You count 8. What next?</p><p>Expect 9 items. Recount and check the latest receipts and sales before reporting the missing unit.</p></details>
 <div class="actions">${btn('View Pro options','Subscription','lime')}<button class="ghost" onclick="jobOpen(143)">Earn 30 days with 5 referrals</button></div>`}
 </section></div>`
}
icons['Career paths']='↗'
sections[0][1].splice(2,0,'Career paths')
features.splice(1,0,['↗','Career paths','Learn core skills, take quizzes and build a work sample across '+careerPaths.length+' career paths.','Career paths'])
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
