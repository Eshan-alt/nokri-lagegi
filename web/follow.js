// A saved alert is matched against new rows on the site. It never enrolls a user in email.
function watchTerms(){return studyData().newsWatch??=[]}
function watched(row){
 const phrase=[row.title,row.source,row.location].filter(Boolean).join(' ').toLowerCase()
 return watchTerms().some(term=>term.toLowerCase().split(/\s+/).every(word=>phrase.includes(word)))
}
function saveWatch(form){
 const term=form.elements.namedItem('term').value.trim().replace(/\s+/g,' ').slice(0,60)
 if(!term)return
 if(watchTerms().some(s=>s.toLowerCase()===term.toLowerCase()))return toast('Already following that topic.')
 if(watchTerms().length===12)return toast('Remove a topic before adding another.')
 watchTerms().push(term)
 save();newsFilter('Following')
}
function removeWatch(index){
 watchTerms().splice(index,1);save();render()
}
function watchEditor(){
 return `<details class="follow-box" ${bulletinTab==='Following'?'open':''}><summary>Follow topics and employers · ${watchTerms().length}/12</summary>
 <p>See matches under Following whenever you open Daily news. Try “UGC NET”, “intern”, “analyst” or a city. Each phrase must match all of its words.</p>
 <form class="news-actions" onsubmit="event.preventDefault();saveWatch(this)"><input name="term" required maxlength="60" placeholder="Exam, role, city or employer" aria-label="Follow a topic"><button class="small">Follow</button></form>
 <div class="news-actions">${watchTerms().map((term,i)=>`<button class="small soft" onclick="removeWatch(${i})" aria-label="Unfollow ${esc(term)}">${esc(term)} ×</button>`).join('')}</div></details>`
}
function noteFromRelease(form,index){
 const row=newsItems()[index]
 if(!row)return
 const text=form.elements.namedItem('takeaway').value.trim().slice(0,500)
 const prompt=form.elements.namedItem('prompt').value.trim().slice(0,160)
 if(!text)return toast('Write a takeaway before saving.')
 const savedNote=state.notes.find(n=>n.release===row.url)
 const note={t:row.source+' · '+row.title,b:text+'\n'+row.url,release:row.url}
 if(savedNote)Object.assign(savedNote,note)
 else state.notes.push(note)
 if(prompt){
  const prev=state.flashcards.find(f=>f.release===row.url)
  const card={q:prompt,a:text,release:row.url}
  if(prev)Object.assign(prev,card)
  else state.flashcards.push(card)
 }
 markStory(row.url);recordStudy('Reading');save()
 form.querySelector('output').textContent=prompt?'Note and flashcard saved.':'Note saved.'
}
function releaseTools(row,index){
 const note=state.notes.find(n=>n.release===row.url)
 const card=state.flashcards.find(f=>f.release===row.url)
 return `<details class="news-save"><summary>${note?'Edit revision note':'Write a revision note'}</summary>
 <form onsubmit="event.preventDefault();noteFromRelease(this,${index})" class="stack">
 <label class="field">What should you remember?<textarea maxlength="500" required name="takeaway">${esc(note?.b?.split('\nhttps://')[0]||'')}</textarea></label>
 <label class="field">Flashcard question (optional)<input name="prompt" maxlength="160" value="${esc(card?.q||'')}"></label>
 <button class="small">Save to study workspace</button><output aria-live="polite"></output></form>
 ${btn('Study workspace','Study workspace','soft small')}</details>`
}
function applicationSummary(){
 const applications=state.jobs
 const steps=['Saved','Applied','Assessment','Interview','Offer','Rejected']
 const counts=steps.map(stage=>applications.filter(j=>j.status===stage).length)
 const due=applications.map((job,i)=>({...job,i})).filter(j=>j.follow&&j.follow<=today()&&!['Rejected','Offer'].includes(j.status))
 return `<section class="card pipeline"><h3>Application pipeline</h3><div class="flow-steps">${steps.map((s,i)=>`<div><b>${counts[i]}</b><small>${s}</small></div>`).join('')}</div>
 ${due.map(j=>`<div class="split follow-row"><p>Follow up with ${esc(j.c)} · ${esc(j.r)} (${esc(j.follow)})</p><button class="small soft" onclick="clearFollow(${j.i})">Done</button></div>`).join('')}
 <div class="actions">${jobBtn('Find openings',"openNews('Jobs')")}${btn('My calendar','Placement calendar','soft small')}${applications.length?'<button class="small ghost" onclick="exportApplications()">Export CSV</button>':''}</div></section>`
}
function clearFollow(i){
 delete state.jobs[i].follow
 save();render()
}
function followCard(i){
 const item=state.jobs[i]
 return `<label class="field follow-field">Follow-up date<input type="date" value="${esc(item.follow||'')}" onchange="state.jobs[${i}].follow=this.value;save();render()"></label>
 <label class="field follow-field">Next step<input type="text" maxlength="160" value="${esc(item.next||'')}" placeholder="e.g. Send work sample" onchange="state.jobs[${i}].next=this.value.trim();save()"></label>`
}
function csvField(value){
 let s=String(value||'').replace(/[\r\n]/g,' ')
 if(/^[\s\u0000-\u001f]*[+=@-]/.test(s))s="'"+s
 return '"'+s.replaceAll('"','""')+'"'
}
function exportApplications(){
 const rows=[['Employer','Position','Stage','Deadline','Follow-up','Next step','Listing'],...state.jobs.map(j=>[j.c,j.r,j.status,j.date,j.follow,j.next,j.url])]
 const content=rows.map(row=>row.map(csvField).join(',')).join('\r\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\uFEFF',content],{type:'text/csv;charset=utf-8'}))
 a.download='Nokri-Lagegi-applications-'+today()+'.csv'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),2500)
}
const oldCalendarData=calendarData
calendarData=function(){
 const extras=state.jobs.filter(j=>j.follow&&!['Rejected','Offer'].includes(j.status)).map(j=>({company:j.c,label:'Follow up · '+(j.next||j.r),date:j.follow}))
 return oldCalendarData().concat(extras).sort((a,b)=>a.date.localeCompare(b.date))
}
