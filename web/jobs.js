const jobGroups=[
['Government','Latest Govt Jobs|Central Govt Jobs|State Govt Jobs|Employment News (Rojgar Samachar)|SSC Jobs|Railway Jobs (RRB / RRC)|Banking Jobs (IBPS / SBI / RBI)|Insurance Jobs (LIC / NIACL / ESIC)|Police & Defence Jobs|UPSC & Civil Services|State PSC Jobs|Teaching Jobs (TET / CTET / TGT / PGT)|PSU & Engineering Govt Jobs|Court & Law Govt Jobs|Medical & Nursing Govt Jobs|Forest & Wildlife Jobs|Agriculture & ICAR Jobs|Anganwadi & GDS Jobs|Apprentice Jobs|Govt Jobs Without Exam|Outsourcing & Contractual Govt Jobs|Offline Form Jobs|Research & Fellowship Jobs (JRF / SRF)|IIT / NIT / AIIMS Staff Jobs|Aviation & Shipyard Jobs|Ex-Servicemen Jobs|Sports Quota Jobs|PwD / Divyang Jobs|Female Govt Jobs|Deputation Jobs'],
['Exam updates','Admit Cards|Exam City Intimation|Results|Scorecards & Merit Lists|Answer Keys|Exam Dates & Schedules|Typing & Skill Test Schedules|Postponed & Cancelled Exams|Correction Window Updates|Document Verification (DV) Updates|Syllabus & Exam Pattern|Cut-Off Marks|Previous Year Papers (PYQs)|Closing Soon Alerts'],
['Education & schemes','Admissions & Entrance Exams (JEE / NEET / GATE / CUET / CLAT)|Scholarships & Fellowships|Sarkari Yojana'],
['Private sector','Freshers Jobs|Off-Campus Drives|Paid Internships & PPOs|Work From Home (WFH) Jobs|Part-Time & Student Jobs|Walk-In Interviews|IT & Software Jobs|AI & Data Science Jobs|GCC & MNC Hub Jobs|Startup & MNC Hiring|EV & Semiconductor Jobs|Renewable Energy & Solar Jobs|Quick Commerce & Logistics Jobs|Fintech & NBFC Jobs|Private Banking & Finance Jobs|BPO & Telecalling Jobs|Sales & Marketing Jobs|Data Entry & Back-Office Jobs|Healthcare & Pharma Jobs|Hospitality & Travel Jobs|School & Coaching Faculty Jobs|Women Returnee & Diversity Jobs|Freelance & Gig Jobs|Local & Frontline Jobs|Abroad & Gulf Jobs'],
['Qualification','8th Pass Jobs|10th Pass Jobs|12th Pass Jobs|ITI Pass Jobs|Diploma Jobs|Graduate Jobs (BA / B.Com / B.Sc)|Engineering / B.Tech Jobs|Medical / MBBS / Pharmacy Jobs|Post Graduate & MBA Jobs'],
['States & UTs','UP|Bihar|Rajasthan|MP|Haryana|Delhi|Maharashtra|West Bengal|Gujarat|Tamil Nadu|Karnataka|Kerala|Andhra Pradesh|Telangana|Odisha|Punjab|Uttarakhand|Jharkhand|Chhattisgarh|Assam|Himachal Pradesh|Jammu & Kashmir|Union Territories'.split('|').map(s=>s+' Govt Jobs').join('|')],
['Cities','Bengaluru|Hyderabad|Pune|Delhi NCR|Mumbai|Chennai|Ahmedabad|Kolkata|Chandigarh|Jaipur|Indore'.split('|').map(s=>'Jobs in '+s).join('|')],
['Exam tools','Age Eligibility Calculator|Photo & Signature Resizer|PDF Compressor & Merger Tool|In-Hand Salary Calculator|CGPA & Marks Calculator|Negative Marking Score Calculator|Online Typing Speed Test (Hindi / English)|Daily GK & Current Affairs Quiz|Exam Calendar 2026-2027|Important Govt Links & Certificates|Exam Discussion & Doubt Forum|Recommended Exam Books & Courses'],
['Pro','WhatsApp & Telegram Instant Alerts|Verified Direct Career Page Feed|Direct HR & Recruiter Directory|AI Resume Builder & ATS Checker|AI Resume Tailor per JD|AI Mock Interview Prep|Application & Follow-Up Tracker|Referral & Cold Email Templates|Daily GK & Current Affairs PDFs|Mock Tests & Exam Prep Bundles|1-Page Job Summary Cards|Verified Profile Boost|Ad-Free Experience'],
['Services','Online Form Filling Assistance (Paid)|Single-Exam PYQ & Notes Packs (Paid)|Post a Job / Employer Portal (Paid)|Invite Friends & Unlock Pro (Referral)']
]
const jobCatalog=jobGroups.flatMap(([group,names],g)=>names.split('|').map((name,k)=>({name:name+(g===8?' (Pro)':''),g,k,group})))
const govPortals='www.ncs.gov.in/pages/govt-job-vacancies.aspx'
const jobPress='employmentnews.gov.in/NewEmp/AllJobs.aspx?k=All'
const pscList='cms.upsc.gov.in/state-public-service-commissions/'
const upCal='www.upsc.gov.in/examination-calendar/'
const upNotice='www.upsc.gov.in/exam-notification/'
const upPapers='www.upsc.gov.in/examinations/previous-question-papers'
const gatePapers='gate2026.iitg.ac.in/QPs-answer-keys.html'
const jobStates='uppsc.up.nic.in bpsc.bihar.gov.in rpsc.rajasthan.gov.in mppsc.mp.gov.in hpsc.gov.in dsssb.delhi.gov.in mpsc.gov.in psc.wb.gov.in gpsc.gujarat.gov.in www.tnpsc.gov.in kpsc.kar.nic.in www.keralapsc.gov.in psc.ap.gov.in www.tgpsc.gov.in www.opsc.gov.in www.ppsc.gov.in psc.uk.gov.in www.jpsc.gov.in psc.cg.gov.in apsc.nic.in hppsc.hp.gov.in jkpsc.nic.in www.india.gov.in'.split(' ')
const govSources=[govPortals,jobPress,pscList,jobPress,'ssc.gov.in','www.rrbcdg.gov.in indianrailways.gov.in','www.ibps.in sbi.co.in/web/careers opportunities.rbi.org.in','licindia.in www.newindia.co.in www.esic.gov.in/recruitments','joinindianarmy.nic.in www.joinindiannavy.gov.in',upNotice,pscList,'ctet.nic.in kvsangathan.nic.in','careers.bhel.in www.ntpc.co.in','www.sci.gov.in/recruitments/','www.aiimsexams.ac.in','ifs.nic.in moef.gov.in','icar.org.in','www.indiapost.gov.in/gdsonlineengagement wcd.gov.in','www.apprenticeshipindia.gov.in nats.education.gov.in',jobPress,jobPress,jobPress,'csirnet.nta.ac.in www.csir.res.in','www.aiimsexams.ac.in www.iitb.ac.in nith.ac.in','www.aai.aero cochinshipyard.in','dgrindia.gov.in','sportsauthorityofindia.nic.in','depwd.gov.in','www.ncs.gov.in',jobPress]
const examSources=['upsconline.nic.in ssc.gov.in','nta.ac.in www.rrbcdg.gov.in','www.upsc.gov.in ssc.gov.in','upsconline.gov.in www.ibps.in','ssc.gov.in nta.ac.in',upCal,'ssc.gov.in','nta.ac.in www.rrbcdg.gov.in','nta.ac.in ssc.gov.in','www.rrbcdg.gov.in','ssc.gov.in www.upsc.gov.in','www.upsc.gov.in/examinations/cutoff-marks',upPapers+' '+gatePapers,upNotice]
const eduSources=['jeemain.nta.nic.in neet.nta.nic.in gate2026.iitg.ac.in cuet.nta.nic.in consortiumofnlus.ac.in','scholarships.gov.in www.ugc.gov.in','www.myscheme.gov.in/find-scheme']
const privateSources='www.ncs.gov.in www.tcs.com/careers/india internship.aicte-india.org www.ncs.gov.in internship.aicte-india.org www.ncs.gov.in www.amazon.jobs/en/search careers.microsoft.com www.accenture.com/in-en/careers www.startupindia.gov.in www.intel.com/content/www/us/en/jobs/jobs-at-intel.html mnre.gov.in www.amazon.jobs/en/search razorpay.com/jobs www.hdfcbank.com www.concentrix.com www.ncs.gov.in www.ncs.gov.in www.drreddys.com careers.marriott.com www.ncs.gov.in www.tcs.com/careers/india www.upwork.com www.ncs.gov.in emigrate.gov.in'.split(' ')
const qualifications=['www.ncs.gov.in','www.indiapost.gov.in/gdsonlineengagement','ssc.gov.in','www.apprenticeshipindia.gov.in','nats.education.gov.in','www.ibps.in','www.tcs.com/careers/india','www.aiimsexams.ac.in','www.ncs.gov.in']
const jobNotices=[
 ['UPSC','CDS I 2027','2026-12-22','18:00','cms.upsc.gov.in/active-examinations/combined-defence-services-examination-i-2027/',[0,1,8,9,43,77]],
 ['UPSC','NDA & Naval Academy I 2027','2026-12-22','18:00','cms.upsc.gov.in/active-examinations/national-defence-academy-and-naval-academy-examination-i-2027/',[0,1,8,9,43,74]],
 ['IPPB','Cyber security experts · Contract','2026-12-25','23:59','ibpsreg.ibps.in/ippbcsenov26/index.php?b=',[0,1,6,20,43,53]]
]
const examDiary=[
 ['2026-02-08','Engineering Services prelims'],['2026-05-24','Civil Services prelims'],['2026-08-21','Civil Services mains'],['2026-09-13','NDA & CDS II'],['2026-11-22','Forest Service mains'],
 ['2027-01-10','Geo-Scientist prelims'],['2027-01-31','Engineering Services prelims'],['2027-02-02','Civil Services application deadline'],['2027-02-27','CBI DSP LDCE'],['2027-03-14','CISF AC LDCE'],['2027-04-11','NDA & CDS I'],['2027-05-23','Civil Services & Forest Service prelims'],['2027-06-18','Engineering Services mains'],['2027-06-18','IES / ISS'],['2027-06-19','Geo-Scientist mains'],['2027-07-04','CAPF AC'],['2027-07-18','Combined Medical Services'],['2027-08-20','Civil Services mains'],['2027-09-19','NDA & CDS II'],['2027-11-21','Forest Service mains'],['2027-12-18','SO / Steno LDCE']
]

let jobsGroup=-1,jobSelected=-1,jobsQuery='',jobQuizAnswers=[],typingStart=0
const jobSaved=()=>studyData().jobPins??=[]
const linkJob=(url,title=url.split('/')[0])=>`<a class="jobLink" target="_blank" rel="noopener noreferrer" href="https://${esc(url)}">${esc(title)} ↗</a>`
const jobBtn=(label,action,style='soft small')=>`<button class="${style}" onclick="${esc(action)}">${esc(label)}</button>`
const jobNavigate=(name,label=name)=>jobBtn(label,`go('${name}')`)
function jobsHome(g=-1){jobsGroup=g;jobSelected=-1;jobsQuery='';go('Jobs & exams')}
function jobOpen(i){jobSelected=i;typingStart=0;go('Jobs & exams')}
function jobPin(i){const a=jobSaved(),j=a.indexOf(i);if(j<0)a.push(i);else a.splice(j,1);save();render()}
function jobsList(){
 const arr=jobCatalog.map((x,i)=>({...x,i})).filter(x=>(jobsGroup===-1||jobsGroup===x.g||jobsGroup===-2&&jobSaved().includes(x.i))&&jobsQuery.trim().toLowerCase().split(/\s+/).every(q=>(x.name+' '+x.group).toLowerCase().includes(q)))
 return arr.length?jobGroups.map(([group],g)=>{
 const items=arr.filter(x=>x.g===g)
 return items.length?`<section class="jobSection"><h3>${esc(group)} <small>${items.length}</small></h3><div class="grid">${items.map(({i,name})=>`<div class="jobPick"><button onclick="jobOpen(${i})">${esc(name)}</button><button aria-label="Save ${esc(name)}" aria-pressed="${jobSaved().includes(i)}" onclick="jobPin(${i})">${jobSaved().includes(i)?'★':'☆'}</button></div>`).join('')}</div></section>`:''
 }).join(''):'<p>No matches. Try another search or save categories with the star.</p>'
}
function jobNoticesView(i=-1){
 const rows=jobNotices.map((v,n)=>({v,n})).filter(({v})=>(i<0||v[5].includes(i))&&Date.parse(v[2]+'T'+v[3]+':00+05:30')>Date.now()&&(i!==43||v[2]<=shiftDay(7)))
 return rows.length?`<h3>Selected deadlines</h3><p>Checked 19 Dec 2026 · Times in IST. Confirm any extensions on the issuing site.</p><div class="grid">${rows.map(({v:[org,role,date,time,url],n})=>`<article class="card"><small>${org} · ${date} · ${time}</small><h4>${esc(role)}</h4>${linkJob(url,'Read notice')} ${jobBtn('Track','jobTrack('+n+')')}</article>`).join('')}</div>`:''
}
function jobTrack(n){
 const [c,r,date,,url]=jobNotices[n]
 state.jobs??=[]
 if(!state.jobs.some(j=>j.c===c&&j.r===r)){state.jobs.push({c,r,date,url:'https://'+url,status:'Saved'});save()}
 go('Application tracker')
}
function jobCalendarSave(i){
 const [date,label]=examDiary[i],events=studyData().events
 if(!events.some(e=>e.date===date&&e.label===label)){events.push({company:'UPSC',date,label});save()}
 toast('In placement calendar')
}
function jobCalendar(){
 return `<p>Selected UPSC dates, including the first day of multi-day exams. Dates can change. ${linkJob(upCal,'Check latest calendar')}</p>${jobNavigate('Placement calendar')}${[2027,2026].map(y=>`<h3>${y}</h3>${examDiary.map(([date,name],i)=>date.startsWith(y)?`<div class="jobRow"><b>${date}</b><span>${esc(name)}</span>${date>=today()?jobBtn('Add to calendar','jobCalendarSave('+i+')'):'Past'}</div>`:'').join('')}`).join('')}`
}
function jobSources(x,i){
 const {g,k,name}=x
 const dest=[govSources,examSources,eduSources,privateSources,qualifications,jobStates][g]?.[k]||'www.ncs.gov.in'
 const city=g===6?name.replace('Jobs in ',''):'India'
 const keywords=g===6?'':name.replace(' Govt Jobs',' recruitment').replace(/ Jobs$/,'')
 const search=g===3||g===6||g===4?'in.indeed.com/jobs?q='+encodeURIComponent(keywords)+'&l='+encodeURIComponent(city):'www.google.com/search?q='+encodeURIComponent(keywords+' India 2026 2027 (site:gov.in OR site:nic.in OR site:ac.in)')
 const more=g===5?[pscList]:g===0?[jobPress,govPortals]:g===1?['ssc.gov.in','nta.ac.in','www.upsc.gov.in']:g===6?['www.amazon.jobs/en/search?base_query=&loc_query='+encodeURIComponent(city+', India')]:[]
 const due=i===43?calendarData().filter(e=>e.date>=today()&&e.date<=shiftDay(7)):[]
 return jobNoticesView(i)+`<h3>Find ${esc(name)}</h3><p>These links open external sources. Check the latest notice for dates, eligibility, fees and selection rules.</p><div class="jobLinks">${[...new Set([...dest.split(' '),...more])].map(d=>linkJob(d)).join('')}${linkJob(search,'Search for '+name)}</div>${due.map(e=>`<p>${esc(e.date)} · ${esc(e.company)} · ${esc(e.label)}</p>`).join('')}<div class="actions">${jobNavigate('Application tracker','Track an opening')}${jobNavigate('Placement calendar')}${jobBtn('Age check','jobOpen(115)')}</div>`+(i===35?jobCalendar():'')+(i===43?'<p>Closing soon covers the next seven days of selected notices and your calendar.</p>':'')
}
function jobHub(){
 if(jobSelected<0){
 const filters=[[-1,'All'],[-2,'Saved'],...jobGroups.map(([n],i)=>[i,n])]
 return title('Jobs & exams','Browse jobs, exam notices and tools for students across India.',jobBtn('Invite friends','jobOpen(143)'))+`<div class="jobBoard"><div class="kitHeader"><input type="search" aria-label="Search jobs and exams" placeholder="Search SSC, B.Tech, Himachal Pradesh, admit cards…" value="${esc(jobsQuery)}" oninput="jobsQuery=this.value;document.getElementById('jobItems').innerHTML=jobsList()"><div class="chiprow">${filters.map(([g,n])=>jobBtn(n,'jobsGroup='+g+';render()','chip '+(jobsGroup===g?'on':''))).join('')}</div></div>${jobsGroup===-1&&!jobsQuery?jobNoticesView():''}<div id="jobItems">${jobsList()}</div></div>`
 }
 const i=jobSelected,x=jobCatalog[i]
 return title(esc(x.name),esc(x.group),jobBtn('Back to directory','jobSelected=-1;render()','ghost small'))+`<section class="card jobBoard" id="jobDetail">${i<115?jobSources(x,i):i<127?jobTools(i):jobService(i)}<p role="status" id="jobStatus"></p></section>`
}
const jField=(label,type='text',val='',extra='')=>`<label class="field">${esc(label)}${type==='area'?`<textarea required maxlength="8000" ${extra}>${esc(val)}</textarea>`:`<input required type="${type}" value="${esc(val)}" ${type==='number'?'min="0" step="any"':''} ${extra}>`}</label>`
const jForm=(fields,action='jobCalculate',btnText='Calculate')=>`<form class="stack" onsubmit="event.preventDefault();${action}(this)">${fields}<button>${btnText}</button></form>`
function jobMath(i,a){
 if(i===115){
 let [birth,cutoff,min,max]=a
 requireKit(birth<=cutoff&&+min<=+max&&Number.isInteger(+min)&&Number.isInteger(+max),'Check date order and age limits.')
 const age=+cutoff.slice(0,4)- +birth.slice(0,4)-(cutoff.slice(5)<birth.slice(5)?1:0)
 return age+' completed years · '+(age>=+min&&age<=+max?'Within':'Outside')+' your inclusive range. Confirm exceptions and relaxations in the notice.'
 }
 let [b,c,d,e]=num(...a)
 if(i===118){requireKit(c+d+e<=b,'Deductions exceed gross salary.');return rupees(b-c-d-e)+' estimated monthly in-hand · '+rupees((b-c-d-e)*12)+' annually'}
 if(i===119){requireKit(c>0&&b<=c&&d<=10&&e>0,'Check marks, CGPA and your institution’s conversion factor.');return pct(b,c)+' from marks · '+round(d*e)+'% from CGPA using your multiplier'}
 requireKit(Number.isInteger(b)&&Number.isInteger(c),'Use whole question counts.')
 return round(b*d-c*e)+' marks · '+pct(b,b+c)+' accuracy'
}
const jobValues=f=>[...f.querySelectorAll('input,textarea,select')].map(n=>n.value.trim())
function jobCalculate(f){try{$('#jobStatus').textContent=jobMath(jobSelected,jobValues(f))}catch(e){$('#jobStatus').textContent=e.message}}
function jobTools(i){
 const math={118:'Monthly gross (₹)|Employee PF (₹)|Monthly tax withheld (₹)|Other deductions (₹)',119:'Marks obtained|Maximum marks|CGPA out of 10|University multiplier',120:'Correct|Incorrect|Marks per correct|Penalty per wrong answer'}
 if(math[i])return jForm(math[i].split('|').map(s=>jField(s,'number')).join(''))+(i===119?jobNavigate('Career tools','Open weighted CGPA and semester tools'):'')
 if(i===115)return jForm(jField('Birth date','date')+jField('Cut-off date','date',today())+jField('Minimum age','number',18)+jField('Maximum age','number',30))
 if(i===116)return '<p>Local JPEG export. Enter the notice dimensions in pixels. The image is fitted on white without cropping.</p>'+jForm(jField('Photo or signature','file','','accept="image/png,image/jpeg,image/webp"')+jField('Width','number',300)+jField('Height','number',400)+jField('Maximum KB','number',100),'jobImage','Resize and preview')+'<div id="jobFile"></div>'
 if(i===117)return '<p>Choose one PDF to optimise or several to merge in selection order. Lossless compression may leave scanned pages unchanged. Use unsigned copies. Processing stays in this browser.</p>'+jForm(jField('PDF files · 25 MB combined','file','','multiple accept="application/pdf"'),'jobPdf','Optimise and merge')+'<div id="jobFile"></div>'
 if(i===121)return jobTyping()
 if(i===122)return jobGk()
 if(i===123)return jobCalendar()
 if(i===124)return [['DigiLocker','www.digilocker.gov.in'],['National government services','services.india.gov.in'],['Aadhaar services','myaadhaar.uidai.gov.in'],['Scholarships','scholarships.gov.in'],['Employment','www.ncs.gov.in'],['Schemes','www.myscheme.gov.in'],['UPSC applications','upsconline.nic.in']].map(([n,s])=>linkJob(s,n)).join('')
 if(i===125)return account.registered?'<p>Visible to registered members. Do not post personal information or links. Report inappropriate content.</p>'+jForm(jField('Question','area','','maxlength="1200"'),'jobPost','Post question')+'<div id="jobThreads"></div>':jobRegister()
 return `<h3>General studies</h3><p>Start with NCERT Indian Constitution at Work and India: Physical Environment. Make a chapter summary and attempt a past paper.</p>${linkJob('ncert.nic.in/textbook.php','NCERT textbooks')}${linkJob(upPapers,'UPSC previous papers')}<h3>Engineering</h3><p>Choose the NPTEL course for your paper, then use the GATE answer keys to review timed attempts.</p>${linkJob('nptel.ac.in','NPTEL courses')}${linkJob(gatePapers,'GATE papers and keys')}${linkJob('swayam.gov.in','SWAYAM course catalogue')}`
}


let jobBlobUrl=''
function jobFile(blob,name,info){
 if(jobBlobUrl)URL.revokeObjectURL(jobBlobUrl)
 jobBlobUrl=URL.createObjectURL(blob)
 $('#jobFile').innerHTML=(blob.type==='image/jpeg'?`<img src="${jobBlobUrl}" alt="Resized preview" style="max-width:100%;max-height:280px;display:block">`:'')+`<a class="jobLink" download="${name}" href="${jobBlobUrl}">Download ${name} · ${round(blob.size/1024)} KB</a>`
 $('#jobStatus').textContent=info
}
async function jobImage(f){
 const out=$('#jobStatus')
 $('#jobFile').innerHTML=''
 try{
 const [,w,h,kb]=jobValues(f).map(Number);wholeKit(w,h,kb)
 requireKit(Math.max(w,h)<=4000,'Maximum dimension is 4,000 pixels.')
 const file=f.querySelector('input').files[0]
 requireKit(file.size<=12000000,'Choose an image below 12 MB.')
 const img=await createImageBitmap(file),canvas=document.createElement('canvas')
 canvas.width=w;canvas.height=h
 const ctx=canvas.getContext('2d'),s=Math.min(w/img.width,h/img.height)
 ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h)
 ctx.drawImage(img,(w-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s);img.close()
 for(let q=96;q>0;q-=5){
 const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',q/100))
 if(!out.isConnected)return
 if(blob&&blob.size<=kb*1024)return jobFile(blob,'resized.jpg',w+' × '+h+' pixels')
 }
 out.textContent='Size target too small. Reduce the dimensions or increase the KB limit.'
 }catch(e){out.textContent=e.message}
}
async function jobPdf(f){
 const out=$('#jobStatus'),files=[...f.querySelector('input').files]
 $('#jobFile').innerHTML='';out.textContent='Processing…'
 try{
 const bytes=files.reduce((n,x)=>n+x.size,0)
 requireKit(bytes<=25*1024**2,'Select up to 25 MB combined.')
 if(!window.PDFLib)await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='/pdfVendor.js';script.onload=resolve;script.onerror=reject;document.head.appendChild(script)})
 const doc=await window.PDFLib.PDFDocument.create()
 for(const file of files){
 const src=await window.PDFLib.PDFDocument.load(await file.arrayBuffer())
 const pages=await doc.copyPages(src,src.getPageIndices())
 pages.forEach(p=>doc.addPage(p))
 }
 const blob=new Blob([await doc.save({useObjectStreams:true})],{type:'application/pdf'})
 if(out.isConnected)jobFile(files.length===1&&blob.size>=bytes?files[0]:blob,'documents.pdf',doc.getPageCount()+' pages · '+(blob.size<bytes?round((1-blob.size/bytes)*100)+'% smaller':files.length===1?'Original kept. No size reduction.':'Merged without size reduction.'))
 }catch(e){out.textContent=e.message||'Use valid, unlocked PDFs.'}
}
const jobTexts=['Good preparation begins with a clear goal. Check the official notice, record each deadline and review your work before submitting the application. Practise a little every day to improve your speed and accuracy.','अच्छी तैयारी के लिए लक्ष्य तय करें। आवेदन करने से पहले सभी निर्देश ध्यान से पढ़ें। समय पर अभ्यास करने से गति और शुद्धता में सुधार होता है। हर दिन अपनी गलतियों को पहचानें और उन्हें सुधारने का प्रयास करें।']
let typingHindi=0
function jobTyping(){
 return jobBtn('English','typingHindi=0;typingStart=0;render()')+jobBtn('हिन्दी','typingHindi=1;typingStart=0;render()')+`<h3 lang="${typingHindi?'hi':'en'}">${jobTexts[typingHindi]}</h3><p>Use your keyboard. Timing begins with your first character. Speed is measured in five-character units.</p><textarea aria-label="Typing test" onpaste="event.preventDefault()" oninput="if(!typingStart)typingStart=Date.now()" id="typingText"></textarea>`+jobBtn('Finish test','jobSpeed()')+jobBtn('Restart','typingStart=0;render()')
}
function jobSpeed(){
 const field=$('#typingText'),a=Array.from(field.value.normalize()),b=Array.from(jobTexts[typingHindi].normalize())
 if(!a.length||!typingStart)return toast('Type the passage first.')
 const seconds=Math.max(1,(Date.now()-typingStart)/1000)
 field.readOnly=true;typingStart=0
 $('#jobStatus').textContent=round(a.length*12/seconds)+' WPM · '+pct(a.filter((x,i)=>x===b[i]).length,a.length)+' positional accuracy · '+round(seconds)+' seconds · '+a.length+'/'+b.length+' characters'
}
const gkSources=['www.isro.gov.in/ISRO_EN/Mission_GSLVF18.html','www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/news/live-india-new-zealand-chase-world-cup-glory','www.pib.gov.in/PressReleasePage.aspx?PRID=2219388',upCal]
const dailyFacts=[
 ['Which satellite was paired with GSLV-F18 in 2026?','NVS-03','EOS-05','GSAT-6',0],
 ['Which country won the 2026 men’s T20 World Cup?','India','England','Australia',1],
 ['Who joined India’s 77th Republic Day as a chief guest?','Ursula von der Leyen','Jacinda Ardern','Kofi Annan',2],
 ['Which month is scheduled for the 2027 Civil Services prelims?','May','March','August',3],
 ['Which city hosted the 2026 men’s T20 World Cup final?','Ahmedabad','Delhi','Mumbai',1],
 ['Which team faced India in the 2026 men’s T20 World Cup final?','New Zealand','Pakistan','South Africa',1],
 ['Which numbered flight of GSLV was F18?','20th','15th','18th',0],
 ['Which body conducts India’s Civil Services Examination?','UPSC','UGC','IBPS',3],
 ['Which organisation runs the GSLV programme?','ISRO','ESA','NASA',0],
 ['Which event marked its 77th edition in India in January 2026?','Republic Day','Independence Day','Constitution Day',2],
 ['Which exam shares the 2027 Civil Services preliminary paper?','Indian Forest Service','Combined Medical Services','Engineering Services',3],
 ['Which two exams are scheduled for 11 April 2027?','NDA I and CDS I','CAPF and CMS','IES and ISS',3]
]
function dailySet(){
 const day=Math.floor(Date.parse(today())/86400000)
 return Array.from({length:5},(_,i)=>{let [q,a,b,c,s]=dailyFacts[(day+i*5)%dailyFacts.length],key=(day+i*7)%3,options=[b,c];options.splice(key,0,a);return {q,a,s,options,key}})
}
function jobGk(){
 const set=dailySet(),n=jobQuizAnswers.length
 if(n===5)return `<h3>${set.filter((x,i)=>x.key===jobQuizAnswers[i]).length} / 5 correct</h3>${set.map((x,i)=>`<p>${x.key===jobQuizAnswers[i]?'✓':'✗'} ${x.q} <b>${x.a}</b> ${linkJob(gkSources[x.s],'Source')}</p>`).join('')}${jobBtn('Retry','jobQuizAnswers=[];render()')}`
 return `<p>${today()} · Daily rotation from a 2026 question bank · ${n+1} / 5</p><h3>${set[n].q}</h3>${set[n].options.map((s,i)=>jobBtn(s,'jobAnswer('+i+')','labOption')).join('')}`
}
function jobAnswer(i){
 jobQuizAnswers.push(i)
 if(jobQuizAnswers.length===5){
 state.history.push({type:'Quiz',title:'Daily GK',score:dailySet().filter((x,j)=>jobQuizAnswers[j]===x.key).length,total:5,date:today()})
 recordStudy('Quiz');save()
 }
 render()
}
function jobRegister(){return '<p>Register or log in to use this feature.</p>'+jobBtn('Register',"showAccount('register')")+jobBtn('Log in',"showAccount('login')")}
const jobRequest=(name,data)=>apiAccount('/api/jobs/'+name,data,data?'POST':'GET')
const jobKinds={138:'Profile review',140:'Form assistance',141:'Exam pack',142:'Employer listing'}
async function jobPost(f,parent=''){
 const status=$('#jobStatus')
 try{
 const kind=jobKinds[jobSelected]||'forum'
 const body=jobValues(f).join('\n')
 await jobRequest('post',{body,kind,parent});f.reset();status.textContent=kind==='forum'?'Posted.':'Request recorded. No payment taken.'
 await loadJobPane()
 }catch(e){status.textContent=e.message}
}
async function jobModerate(id,remove){
 if(remove&&!confirm('Remove your entry?'))return
 try{await jobRequest(remove?'delete':'flag',{id});await loadJobPane();toast(remove?'Removed':'Report received.')}catch(e){toast(e.message)}
}
function threadView(data){
 function line(x){return `<p>${esc(x.body)}</p><small>${new Date(x.created).toLocaleDateString('en-IN')} · ${x.mine?'You':'Member'}</small> ${jobBtn(x.mine||data.admin?'Remove':'Report',`jobModerate('${x.id}',${!!(x.mine||data.admin)})`)}`}
 return data.posts.filter(x=>!x.parent).map(x=>`<article class="card">${line(x)}${data.posts.filter(y=>y.parent===x.id).map(y=>'<blockquote>'+line(y)+'</blockquote>').join('')}<details><summary>Reply</summary><form class="stack" onsubmit="event.preventDefault();jobPost(this,'${x.id}')">${jField('Reply','area')}<button>Post reply</button></form></details></article>`).join('')||'<p>No questions yet. Start the discussion above.</p>'
}
async function loadJobPane(){
 const el=$('#jobThreads'),i=jobSelected
 if(!el||!account.registered)return
 el.textContent='Loading…'
 try{
 if(i===125)el.innerHTML=threadView(await jobRequest('board'))
 else if(i===143){
 const {count,until,code}=await jobRequest('invite')
 el.innerHTML=`<h3>${count} successful registrations</h3><progress value="${count%5}" max="5"></progress><p>${5-count%5} more for the next 30 days. ${until>Date.now()?'Pro active until '+new Date(until).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+' IST. Refresh to use new access.':''}</p><input aria-label="Referral link" id="inviteLink" readonly value="${location.origin}/?invite=${esc(code)}">${jobBtn('Copy invite link','copyInvite()')}`
 }else if(jobKinds[i]){
 const {orders}=await jobRequest('orders')
 el.innerHTML=orders.filter(x=>x.kind===jobKinds[i]).map(x=>`<article class="card"><small>Request received · ${new Date(x.created).toLocaleDateString('en-IN')}</small><p>${esc(x.body)}</p>${jobBtn('Withdraw',`jobModerate('${x.id}',true)`)}</article>`).join('')
 }else if(hasPro){
 const config=await jobRequest('pro')
 if(i===127)el.innerHTML=[config.whatsapp,config.telegram].filter(Boolean).map(u=>linkJob(u.slice(8),'Join '+new URL(u).hostname)).join('')||'Channel links are not configured. Use the placement calendar for saved deadlines.'
 if(i===129)el.innerHTML=config.contacts.map(x=>`<p>${esc(x.company)} · ${esc(x.role)} · ${esc(x.contact)}</p>`).join('')||'No approved recruiter contacts are listed yet.'
 if(i>=130&&i<=132)el.innerHTML=config.ai?'<p>Submitting sends the text to OpenAI. Remove personal details first.</p>'+jForm(jField('Resume, job description or practice answer','area'),'jobAI','Send to AI coach'):'AI processing is not connected. Use the practice tools above.'
 }
 }catch(e){el.textContent=e.message}
}
async function copyInvite(){try{await navigator.clipboard.writeText($('#inviteLink').value);toast('Copied')}catch{$('#inviteLink').select()}}
async function jobAI(f){
 const status=$('#jobStatus');status.textContent='Preparing feedback…'
 try{status.textContent=(await jobRequest('ai',{body:['Draft a resume and review ATS readability','Tailor this resume to the supplied job description','Simulate a mock interview and give feedback'][jobSelected-130]+'\n'+jobValues(f)[0]})).text}catch(e){status.textContent=e.message}
}


function jobService(i){
 if(i===143)return '<h3>Invite five friends for 30 days of Pro</h3><p>Each new account must open your link and complete registration in the same browser. Existing accounts and self-referrals do not count. Every five successful referrals add 30 days.</p>'+(account.registered?'<div id="jobThreads"></div>':jobRegister())
 if(i<140&&!hasPro)return '<h3>Placement Pro</h3><p>Unlock Pro with five referrals. Paid checkout is inactive. Channel alerts, recruiter listings, AI and profile promotion depend on provider setup.</p>'+jobBtn('Invite friends','jobOpen(143)')+jobNavigate('Subscription')
 if(jobKinds[i]){
 const fields={138:['Profile link and public achievements'],140:['Exam name','Which step do you need help with?'],141:['Exam and year','Subjects requested'],142:['Employer','Role and location','Official careers URL','Qualifications and deadline']}
 return '<p>Private request only. No payment, publication, verification or fulfilment is automatic. Service delivery is pending operator setup. Do not share credentials, identity documents or payment information.</p>'+(i===141?linkJob(upPapers,'Free UPSC papers')+linkJob(gatePapers,'Free GATE papers'):i===140?jobBtn('Prepare photo','jobOpen(116)')+jobBtn('Check age','jobOpen(115)'):'')+(account.registered?jForm(fields[i].map(s=>jField(s,s.includes('URL')?'url':'text','','maxlength="280"')).join(''),'jobPost','Save request')+'<div id="jobThreads"></div>':jobRegister())
 }
 const pane='<div id="jobThreads"></div>'
 if(i===127)return jobNavigate('Placement calendar')+pane
 if(i===128)return '<h3>Direct employer pages</h3><p>Check openings and eligibility on the employer’s site. These are career pages, not confirmed individual vacancies.</p>'+['www.amazon.jobs/en/location/bangalore-india','www.tcs.com/careers/india','careers.microsoft.com','www.accenture.com/in-en/careers','sbi.co.in/web/careers','www.ibps.in'].map(x=>linkJob(x)).join('')+jobNoticesView()
 if(i===129)return pane+jobNavigate('Application tracker')
 if(i===130)return jobNavigate('Resume builder')+jobNavigate('Resume checker')+pane
 if(i===131)return jobNavigate('Resume checker')+jobBtn('Skill gap planner',"go('Career tools');openKit(72)")+pane
 if(i===132)return jobNavigate('Mock interviews')+jobNavigate('Skill labs')+pane
 if(i===133)return jobNavigate('Application tracker')+jobNavigate('Placement calendar')+jForm(jField('Employer')+jField('Follow-up date','date',shiftDay(7)),'jobFollow','Add follow-up')
 if(i===134)return [10,11,13,90,91,92].map(n=>jobBtn(toolSet[n].name,"go('Career tools');openKit("+n+")")).join('')
 if(i===135)return jobBtn('Print or save today’s GK as PDF','window.print()')+`<div class="jobPrint"><h3>Daily GK · ${today()}</h3>${dailySet().map(x=>`<p>${x.q} <b>${x.a}</b> ${linkJob(gkSources[x.s],'Source')}</p>`).join('')}</div>`
 if(i===136)return jobNavigate('Daily test')+jobNavigate('Weekly test')+jobNavigate('Assessments')+jobNavigate('Question bank')
 if(i===137)return jForm(jField('Employer')+jField('Position')+jField('Closing date','date')+jField('Eligibility, documents and application steps','area','','style="height:140px"')+jField('Source URL','url'),'jobSummary','Create summary')+'<div id="summaryCard"></div>'
 return '<p>No third-party advertising is displayed on this site. You can also hide subscription prompts in the sidebar.</p>'+jobBtn(studyData().hidePromo?'Show sidebar offer':'Hide sidebar offer','studyData().hidePromo=!studyData().hidePromo;save();render()')
}
function jobSummary(f){
 const [org,role,date,details,url]=jobValues(f)
 $('#summaryCard').innerHTML=`<article class="card jobPrint"><h3>${esc(role)}</h3><b>${esc(org)} · ${esc(date)}</b><p>${esc(details.slice(0,850))}</p><small>${esc(url)}</small></article>${jobBtn('Print summary','window.print()')}`
}
function jobFollow(f){
 const [company,date]=jobValues(f)
 studyData().events.push({company,date,label:'Application follow-up'});save();go('Placement calendar')
}
icons['Jobs & exams']='▣'
sections[0][1].splice(1,0,'Jobs & exams')
features.unshift(['▣','Jobs & exams','Find government notices, private openings and exam tools.','Jobs & exams'])
const jobShell=shell
shell=function(body){
 if(page==='Dashboard')body=body.replace('<div class="stats">',`<button class="calendar-strip course-banner" onclick="jobsHome()"><span><b>Jobs & exams</b><small>Openings, exam dates and application tools</small></span><strong>Browse →</strong></button><div class="stats">`)
 if(page==='Subscription')body=`<button class="calendar-strip course-banner" onclick="jobOpen(143)">Invite 5 friends for 30 days of Pro →</button>`+body
 let html=jobShell(body)
 return hasPro&&studyData().hidePromo?html.replace('class="sidepromo"','class="sidepromo" style="display:none"'):html
}
const priorJobsRender=render
render=function(){
 if(page!=='Jobs & exams')return priorJobsRender()
 $('#app').innerHTML=shell(jobHub())+modalHTML()
 const tag=$('.barright .tag');if(tag)tag.textContent=hasPro?'Premium':'Free plan'
 const avatar=$('.avatar');if(avatar)avatar.onclick=()=>showAccount('login')
 loadJobPane()
}
if(typeof location!=='undefined'&&location.hash==='#jobs')page='Jobs & exams'
render()

