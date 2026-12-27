// Generated drills are for general preparation and do not imitate an official paper.
const practiceTopics=['Quant','Reasoning','English','Data interpretation']
const languagePractice=[
 ['Which word means “brief and clear”?','Concise','Lengthy','Indirect','Confusing','Concise writing avoids extra words.'],
 ['The list of applicants ___ on the desk.','is','are','were','have','The subject is the singular noun list.'],
 ['She has worked here ___ 2022.','since','for','by','during','Use since with a starting point.'],
 ['Each candidate ___ a unique ID.','has','have','are','were','Each takes a singular verb.'],
 ['Choose the opposite of “expand”.','Shrink','Enlarge','Extend','Stretch','Shrink means to become smaller.'],
 ['The meeting starts ___ noon.','at','in','on','for','Use at for a precise time.'],
 ['Which spelling is correct?','Accommodation','Acommodation','Accomodation','Acomodation','The word contains both a double c and a double m.'],
 ['Choose the most direct sentence.','Please send the file.','It is requested that the file be sent.','It would be good if one could send it.','Sending the file is what is needed.','An imperative names the action and object directly.'],
 ['Choose the correctly punctuated question.','When is the test?','When is the test.','When is the test,','When is the test!','Direct questions end in a question mark.'],
 ['The manager asked me ___ the report.','to review','review','reviewed','reviews','Ask someone to do something takes an infinitive.'],
 ['Which word describes someone who arrives on time?','Punctual','Patient','Prudent','Persistent','Punctual means arriving at the agreed time.'],
 ['We finished the task ___ the deadline.','before','among','between','until','Before describes completion earlier than the deadline.'],
 ['I look forward to ___ you.','meeting','meet','met','have met','Here to is a preposition followed by a gerund.'],
 ['The project was completed ___ three weeks.','in','on','from','at','In expresses the time taken for completion.'],
 ['Choose the verb in “Students revise daily.”','revise','Students','daily','No verb','Revise is the action.'],
 ['We need ___ honest assessment.','an','a','many','those','Honest begins with a vowel sound.'],
 ['Choose the word closest to “verify”.','Confirm','Delay','Doubt','Cancel','Verify means to establish that something is accurate.'],
 ['Neither answer ___ correct.','is','are','have','were','Neither answer is singular.'],
 ['Which sentence is in the active voice?','Riya filed the report.','The report was filed.','The report is being filed.','The report was filed by Riya.','The subject Riya performs the action.'],
 ['He is interested ___ banking.','in','on','by','at','The usual phrase is interested in.'],
 ['A colleague asks for clarification. What do they need?','An explanation','A dismissal','A deadline','A signature','Clarification makes a message easier to understand.'],
 ['All three interns submitted ___ reports.','their','there','they’re','them','Their is the possessive determiner.'],
 ['The team must ___ a decision today.','make','makes','made','making','Use the base form of a verb after must.'],
 ['If she practises regularly, she ___ improve.','will','had','has','does','The first conditional uses will with the base verb.']
]
function practiceQuestion(topic,seed){
 const n=seed%997+1,a=4+(n%17),b=2+(n%7)
 let prompt,correct,explain,distractors
 if(topic===2){
  const row=languagePractice[seed%languagePractice.length]
  prompt=row[0];correct=row[1];distractors=row.slice(2,5);explain=row[5]
 }else if(topic===1){
  const start=n+2,step=b+1
  if(n%2){
   prompt=`What comes next if the gap grows by one each time? ${[0,1,2,3].map(i=>start+step*i+i*(i-1)/2).join(', ')}, …`
   correct=start+step*4+6;explain=`The gaps are ${step}, ${step+1}, ${step+2} and then ${step+3}.`
  }else{
   prompt=`In a line, Mira is ${a} places from the front counting herself and ${b} from the back counting herself. How many people are there?`
   correct=a+b-1;explain=`Add both positions, then subtract one because Mira was counted twice. ${a} + ${b} − 1 = ${correct}.`
  }
 }else if(topic===0){
  if(n%3===0){
   prompt=`An item costs ₹${n*20}. What is the price in rupees after a ${5*b}% discount?`
   correct=n*(20-b);explain=`Subtract the discount of ₹${n*b} from ₹${n*20}.`
  }else if(n%3===1){
   prompt=`A vehicle covers ${(a+30)*b} km in ${b} hours. Find its average speed in km/h.`
   correct=a+30;explain=`Distance divided by time gives ${(a+30)*b} ÷ ${b} = ${correct}.`
  }else{
   prompt=`Two batches have students in a 3:2 ratio. If there are ${n*5} students, how many are in the smaller batch?`
   correct=n*2;explain=`The smaller batch has two of the five equal shares. Multiply ${n*5} by 2/5.`
  }
 }else{
  const x=n+10,y=x+2*a,z=x+3*b
  prompt=`Applications received on Monday, Tuesday and Wednesday were ${x}, ${y} and ${z}. `
  if(n%2){prompt+='What was the three-day total?';correct=x+y+z;explain=`${x} + ${y} + ${z} = ${correct}.`}
  else{prompt+='How many more arrived on Wednesday than Monday?';correct=z-x;explain=`Subtract Monday from Wednesday. ${z} − ${x} = ${correct}.`}
 }
 distractors??=[correct-1,correct+1,correct+b]
 const options=distractors.map(String),position=(seed*7+topic+Math.floor(seed/7))%4
 options.splice(position,0,String(correct))
 return [practiceTopics[topic],prompt,options,position,explain]
}
let practiceSet=null,practiceTimer
function startPractice(topic,count,penalty){
 const journal=studyData().practice??={sequence:0,scores:[]}
 const first=journal.sequence,rows=[]
 for(let i=0;i<count;i++){
  const t=topic===-1?i%4:topic
  const seed=first+(topic===-1?Math.floor(i/4):i)
  rows.push({id:'ps-'+t+'-'+(t===2?seed%languagePractice.length:seed%997),q:practiceQuestion(t,seed)})
 }
 journal.sequence+=topic===-1?Math.ceil(count/4):count
 practiceSet={topic,rows,penalty,answers:[],end:Date.now()+count*60000,index:0}
 save();render();clearInterval(practiceTimer)
 practiceTimer=setInterval(tickPractice,500)
}
function tickPractice(){
 const s=practiceSet
 if(!s||s.finished)return clearInterval(practiceTimer)
 const remaining=Math.ceil((s.end-Date.now())/1000)
 if(remaining<=0)return finishPractice()
 const node=$('#practiceClock');if(node)node.textContent=clock(remaining)
}
function finishPractice(){
 const s=practiceSet
 if(!s||s.finished)return
 clearInterval(practiceTimer)
 s.finished=true
 let correct=0,wrong=0
 s.rows.forEach(({id,q},i)=>{
  if(remember(q,s.answers[i],id))correct++
  else if(s.answers[i]!=null)wrong++
 })
 const result={type:'Quiz',date:today(),title:practiceTopics[s.topic]||'Mixed practice',score:correct,total:s.rows.length,wrong,marks:correct-wrong*s.penalty}
 s.result=result
 state.history.push(result)
 const scores=studyData().practice.scores;scores.unshift(result);scores.splice(20)
 if(correct+wrong)recordStudy('Quiz')
 save()
 if(page==='Practice sets')render()
}
function practiceView(){
 const s=practiceSet
 if(!s){
  const history=studyData().practice?.scores||[]
  return title('Practice sets','Choose a topic, set your marking rule and attempt one question per minute. These are general drills, not official papers.',btn('Exam planner','Exam prep','ghost small'))+
  `<div class="target-panel"><form class="card stack" onsubmit="event.preventDefault();startPractice(+this.topic.value,+this.sizePick.value,+this.penalty.value)">
  <h3>Build a test</h3><label class="field">Section<select name="topic"><option value="-1">Mixed practice</option>${practiceTopics.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select></label>
  <label class="field">Number of questions<select name="sizePick"><option>5</option><option>10</option><option>20</option></select></label>
  <label class="field">Penalty per wrong answer<select name="penalty"><option value="0">None</option><option value="0.25">−0.25</option><option value="0.3333333333333333">−⅓</option><option value="0.5">−0.5</option></select></label>
  <p>Correct answers earn one mark. Skipped questions earn zero. Stay on this tab until you submit.</p><button>Start timed practice</button></form>
  <div class="card stack"><h3>Recent scores</h3>${history.slice(0,6).map(x=>`<div><b>${esc(x.title)} · ${Number(x.marks).toFixed(2)}/${Number(x.total)}</b><p>${esc(x.date)} · ${Number(x.score)} correct · ${Number(x.wrong)} wrong</p></div>`).join('')||'<p>Your next completed test will appear here.</p>'}${btn('Review mistakes','Mistake review','ghost')}</div></div>`
 }
 if(s.finished){
  const r=s.result
  return title('Score '+r.marks.toFixed(2)+' / '+r.total,`${r.score} correct · ${r.wrong} wrong · ${r.total-r.score-r.wrong} skipped. Missed questions are in Mistake review.`,'<button onclick="practiceSet=null;render()">New test</button>')+
  `<div class="stack">${feedbackRows(s.rows,s.answers)}</div>`
 }
 const q=s.rows[s.index].q
 return title(practiceTopics[s.topic]||'Mixed practice',`${s.answers.filter(x=>x!=null).length} answered out of ${s.rows.length}`,`<b class="countdown" id="practiceClock">${clock(Math.max(0,Math.ceil((s.end-Date.now())/1000)))}</b>`)+
 `<div class="card quiz stack"><div class="chiprow">${s.rows.map((_,i)=>`<button class="chip ${i===s.index?'on':''}" onclick="practiceSet.index=${i};render()">${i+1}${s.answers[i]!=null?' ✓':''}</button>`).join('')}</div><h3>${s.index+1}. ${esc(q[1])}</h3>
 ${q[2].map((o,i)=>`<button class="option ${s.answers[s.index]===i?'selected':''}" onclick="practiceSet.answers[practiceSet.index]=${i};render()">${esc(o)}</button>`).join('')}
 <div class="actions"><button class="ghost small" onclick="practiceSet.answers[practiceSet.index]=null;render()">Clear answer</button>${s.index<s.rows.length-1?'<button onclick="practiceSet.index++;render()">Next</button>':''}<button class="soft" onclick="finishPractice()">Submit test</button></div></div>`
}
