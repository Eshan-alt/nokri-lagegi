function switchData(){return studyData().switchPlan??={}}
const switchTargets=()=>careerPaths.filter(p=>!['Government & exams'].includes(p.group))
function switchRole(id){
 if(!switchTargets().some(x=>x.id===id))return
 switchData().target=id;save();render()
}
function switchChecklist(role){
 const skills=pathLessons[role.id].skills,flags=pathSkillProgress()[role.id]||0
 return `<div class="card stack"><h3>Skills for the move</h3>
 <p>Mark what you can already explain. Your choices sync with the career path lessons.</p>
 ${skills.map(([name,desc],i)=>`<label class="goal-check"><input type="checkbox" ${flags&(1<<i)?'checked':''} onchange="togglePathSkill('${role.id}',${i})"><span><b>${esc(name)}</b><br>${esc(desc)}</span></label>`).join('')}
 <b>${3-skillCount(role.id)} skills left to revise</b><p>Work sample · ${esc(role.project)}</p>
 <button onclick="launchCareer('${role.id}')">Start the work sample</button></div>`
}
function compareSwitch(form){
 const [current,offered,extra,bonus]=['current','offered','travel','bonus'].map(k=>Number(form.elements.namedItem(k).value))
 if(!(current>0&&offered>0)||![current,offered,extra,bonus].every(v=>Number.isFinite(v)&&v>=0))return
 const gain=offered-current-extra*12
 $('#comparison').textContent=`Fixed pay change ${((offered/current-1)*100).toFixed(1)}%. After additional costs, the recurring difference is ${rupees(gain/12)} per month. First-year difference including the joining bonus is ${rupees(gain+bonus)}. These figures exclude taxes, variable pay and benefit changes.`
}
function noticeDate(form){
 const date=form.elements.namedItem('resign').value,days=+form.elements.namedItem('days').value
 if(!date||!Number.isInteger(days)||days<0||days>365)return
 const next=shiftDay(days,date)
 const data=switchData()
 data.resign=date;data.noticeDays=days;data.available=next
 save();render()
}
function saveAvailability(){
 const date=switchData().available,events=studyData().events
 if(!date)return
 studyData().events=events.filter(e=>!e.availability)
 studyData().events.push({company:'Job switch',label:'Estimated availability',availability:true,date})
 save();toast('Availability saved to your calendar.')
}
function makeStory(form){
 const data=switchData()
 data.story=['situation','task','action','result'].map(x=>form.elements.namedItem(x).value.trim().slice(0,400))
 save();render()
}
function switchPlanner(){
 const data=switchData(),options=switchTargets()
 const role=options.find(p=>p.id===data.target)||options.find(p=>p.id==='data')
 const story=data.story||[]
 return title('Job switch planner','Plan your next role, prepare an evidence-based interview story and compare offers.',jobBtn('Browse openings',"openNews('Jobs')"))+
 `<section class="card stack"><div class="formgrid">
 <label class="field">Current role or last position<input maxlength="90" placeholder="e.g. Customer support associate" value="${esc(data.current||'')}" onchange="switchData().current=this.value.trim();save()"></label>
 <label class="field">Target role<select onchange="switchRole(this.value)">${options.map(p=>`<option value="${p.id}" ${p===role?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label></div>
 <div class="actions">${btn('Tailor my resume','Resume builder','soft small')}${btn('Track applications','Application tracker','soft small')}${btn('Practise an interview','Mock interviews','soft small')}</div></section>
 <div class="target-panel">${switchChecklist(role)}<section class="card stack"><h3>Notice period</h3>
 <form onsubmit="event.preventDefault();noticeDate(this)" class="stack">
 <label class="field">Resignation date<input type="date" name="resign" required value="${esc(data.resign||today())}"></label>
 <label class="field">Calendar days of notice<input name="days" type="number" min="0" max="365" required value="${Number(data.noticeDays??30)}"></label>
 <button>Estimate availability</button></form>
 ${data.available?`<p>Estimated availability · <b>${esc(data.available)}</b>. This adds calendar days to your resignation date. Confirm the last working day with your employer.</p><button class="soft" onclick="saveAvailability()">Add to calendar</button>`:'<p>Use this estimate to plan your joining date with a recruiter.</p>'}</section></div>
 <div class="target-panel">
 <form class="card stack" onsubmit="event.preventDefault();makeStory(this)"><h3>Interview story builder</h3>
 <p>Use a specific example from your work or studies. Leave out confidential details.</p>
 ${['situation','task','action','result'].map((key,i)=>`<label class="field">${['What was happening?','What did you own?','What did you do?','What changed?'][i]}<textarea required maxlength="400" name="${key}">${esc(story[i]||'')}</textarea></label>`).join('')}
 <button>Save story</button>${story.length?`<p>${esc(story.join(' '))}</p>`:''}</form>
 <form class="card stack" onsubmit="event.preventDefault();compareSwitch(this)"><h3>Compare an offer</h3>
 <p>Enter amounts in rupees. These four values stay in the form and are never saved.</p>
 ${['current','offered','travel','bonus'].map((key,i)=>`<label class="field">${['Current fixed annual pay','Offered fixed annual pay','Extra monthly costs','One-time joining bonus'][i]}<input type="number" name="${key}" min="${i<2?1:0}" max="1000000000" required value="${i<2?'':0}"></label>`).join('')}
 <button>Compare offer</button><p id="comparison" role="status"></p></form>
 </div>`
}
