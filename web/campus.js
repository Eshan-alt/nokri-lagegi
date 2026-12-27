const campusModes=[
 {label:'In college',title:'Internship preparation',checklist:['Identify a role that fits your weekly schedule','Write up one project with your own contribution','Prepare a one-page resume','Confirm dates and learning goals with the employer'],resources:['Paid Internships','Campus Ambassador','Scholarships & Fellowships','Part-Time & Student Jobs','Hackathons','Free Verified Certifications']},
 {label:'Final year',title:'Campus drive readiness',checklist:['Read the exact eligibility conditions in the drive notice','Check preferred roles and the application deadline','Practise an aptitude round and an HR introduction','Save a resume tailored to the drive'],resources:['Freshers Jobs','Off-Campus Drives','Graduate Jobs','NAPS & NATS','PM Internship Scheme','Engineering / B.Tech']},
 {label:'Graduated',title:'Off-campus job search',checklist:['Shortlist two role families and a preferred location','Update the resume with a project or internship','Practise explaining any study or employment gap','Schedule a follow-up for an active application'],resources:['Graduate Jobs','Freshers Jobs','Off-Campus Drives','NAPS & NATS','Govt Exam Gap','Career Switch & Reskilling']}
]
const campusStage=()=>studyData().campusStage??(state.year==='Graduate'?2:state.year==='Final year'?1:0)
const campusSteps=()=>studyData().campusSteps??=[0,0,0]
function campusResource(prefix){
 const i=jobCatalog.findIndex(x=>x.name.toLowerCase().includes(prefix.toLowerCase()))
 return i>=0?jobBtn(jobCatalog[i].name,'jobOpen('+i+')'):''
}
function addDrive(form){
 const value=name=>form.elements.namedItem(name).value.trim()
 const c=value('company'),r=value('role'),date=value('deadline'),url=value('url'),test=value('assessment')
 const message=form.querySelector('output')
 if(!c||!r||date<today()||(test&&test<date))return message.textContent='Check the employer, role and dates. The assessment must be on or after the application deadline.'
 if(url&&!/^https:\/\//i.test(url))return message.textContent='Use the full HTTPS link from the employer.'
 if(state.jobs.some(x=>x.c.toLowerCase()===c.toLowerCase()&&x.r.toLowerCase()===r.toLowerCase()&&x.date===date))return message.textContent='You already saved this drive.'
 const drive=crypto.randomUUID()
 state.jobs.push({c,r,date,url,status:'Saved',drive})
 if(test)studyData().events.push({company:c,date:test,label:'Assessment · '+r,drive})
 save();render();toast('Saved to your application tracker and calendar.')
}
function campusHub(){
 const index=campusStage(),mode=campusModes[index],flags=campusSteps()[index]
 const drives=state.jobs.filter(j=>j.drive)
 const upcoming=drives.filter(j=>j.date>=today()&&j.status==='Saved').sort((x,y)=>x.date.localeCompare(y.date))
 return title('College & first jobs','Plan internships, campus drives and off-campus applications in one place.',btn('My applications','Application tracker','ghost small'))+
 `<div class="chiprow">${campusModes.map((m,i)=>`<button class="chip ${index===i?'on':''}" aria-pressed="${index===i}" onclick="studyData().campusStage=${i};save();render()">${m.label}</button>`).join('')}</div>
 <div class="target-panel"><section class="card stack"><h3>${mode.title}</h3>
 <p>${mode.checklist.filter((x,i)=>flags&(1<<i)).length} of 4 complete</p>
 ${mode.checklist.map((label,i)=>`<label class="goal-check"><input type="checkbox" ${flags&(1<<i)?'checked':''} onchange="campusSteps()[${index}]^=${1<<i};save();render()">${label}</label>`).join('')}
 <div class="actions">${btn('Resume builder','Resume builder','soft small')}${btn('HR practice','Mock interviews','soft small')}${btn('Timed test','Practice sets','soft small')}</div>
 <h3>Explore opportunities</h3><div class="plan-tools">${mode.resources.map(campusResource).join('')}</div>
 <button onclick="openNews('Jobs');bulletinFilter='Early career';render()">Browse early career titles</button></section>
 <form class="card stack" onsubmit="event.preventDefault();addDrive(this)">
 <h3>Add a recruitment drive</h3><p>Enter the dates from a college or employer notice. This saves the opportunity for your own use.</p>
 <label class="field">Company<input name="company" maxlength="100" required></label><label class="field">Role<input name="role" maxlength="120" required></label>
 <label class="field">Application deadline<input type="date" name="deadline" min="${today()}" required></label>
 <label class="field">Assessment date (optional)<input type="date" name="assessment" min="${today()}"></label>
 <label class="field">Official URL (optional)<input type="url" maxlength="500" name="url" placeholder="https://"></label>
 <button>Save drive</button><output aria-live="polite"></output></form></div>
 <div class="card stack"><h3>Upcoming applications</h3>
 ${upcoming.map(j=>`<div class="split"><span><b>${esc(j.c)}</b> · ${esc(j.r)}</span><span class="tag">${esc(dayLabel(j.date))}</span></div>`).join('')||'<p>No upcoming saved drives. Add one from a notice above.</p>'}
 <div class="actions">${btn('Calendar','Placement calendar','ghost small')}${btn('Track stages','Application tracker','soft small')}</div></div>`
}
