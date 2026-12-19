const toolSet=[];
function utility(category,name,inputs,action,tip=''){toolSet.push({category,name,inputs,action,tip})}
function num(...xs){let a=xs.map(Number);if(a.some(x=>!Number.isFinite(x)||x<0))throw Error('Use nonnegative numbers.');return a}
const round=x=>Number(x.toFixed(2)),pct=(a,b)=>b?round(100*a/b)+'%':'No data yet';
function calc(name,fields,fn){utility('Calculators',name,fields.split('|'),(...args)=>{let x=num(...args);let value=fn(...x);if(/Infinity|NaN/.test(value))throw Error('Check your values and use a positive denominator.');return value})}
calc('Weighted CGPA','Current CGPA|Completed credits|Expected SGPA|New credits',(a,b,c,d)=>{if(a>10||c>10)throw Error('Use the 10-point scale.');return round((a*b+c*d)/(b+d))+' projected CGPA'});
calc('Required semester grade','Current CGPA|Completed credits|Target CGPA|Upcoming credits',(a,b,c,d)=>{if(a>10||c>10||!d)throw Error('Check grades and credits.');let need=(c*(b+d)-a*b)/d;return need>10?'Target exceeds a 10-point semester.':round(Math.max(0,need))+' SGPA required'});
calc('Attendance recovery','Sessions attended|Sessions held|Required attendance (%)',(a,b,c)=>{if(a>b||c>=100)throw Error('Check attendance and use a target below 100%.');return Math.max(0,Math.ceil((c*b-100*a)/(100-c)))+' consecutive sessions to attend'});
calc('Placement eligibility','CGPA|Minimum CGPA|Active backlogs|Maximum backlogs',(a,b,c,d)=>a>=b&&c<=d?'Meets the two entered thresholds. Check remaining employer criteria.':'One or both entered thresholds are unmet.');
calc('Mock test score','Correct|Incorrect|Marks per correct answer|Penalty per error',(a,b,c,d)=>round(a*c-b*d)+' marks · '+pct(a,a+b)+' accuracy');
calc('Question pacing','Minutes available|Review minutes|Number of questions',(a,b,c)=>{if(a<=b||!c)throw Error('Allow time for questions.');return round(60*(a-b)/c)+' seconds per question'});
calc('Study capacity','Days remaining|Rest days|Study minutes per day',(a,b,c)=>{if(b>a)throw Error('Rest days exceed total days.');return round((a-b)*c/60)+' available hours'});
calc('Daily problem target','Problems planned|Already solved|Days remaining',(a,b,c)=>Math.ceil(Math.max(0,a-b)/c)+' problems per day');
calc('Target accuracy','Correct so far|Attempted so far|Target accuracy (%)',(a,b,c)=>{if(a>b||c>=100)throw Error('Use a target under 100 and check your attempts.');return Math.max(0,Math.ceil((c*b-100*a)/(100-c)))+' consecutive correct answers needed'});
calc('Interview conversion','Applications sent|Interview invitations|Offers received',(a,b,c)=>{if(c>b||b>a)throw Error('Check the stage counts.');return 'Application to interview · '+pct(b,a)+'\nInterview to offer · '+pct(c,b)});
const writer=(name,labels,action)=>utility('Writing desk',name,labels.split('|'),action,'Edit the draft to match your experience. Copy it into your usual email or messaging app.');
writer('Referral request','Recipient|Company|Role|Relevant evidence',(a,b,c,d)=>'Hi '+a+',\n\nI’m applying for the '+c+' position at '+b+'. '+d+'\n\nWould you be comfortable referring me if my experience looks relevant? I can share my resume and the job link.\n\nThanks,\n'+state.name);
writer('Application email','Recruiter|Position|Evidence of fit',(a,b,c)=>'Subject: Application for '+b+'\n\nDear '+a+',\n\nI would like to apply for '+b+'. '+c+'\n\nI would welcome a chance to discuss how I could contribute.\n\nRegards,\n'+state.name);
writer('Interview thank-you','Interviewer|Discussion topic|Specific takeaway',(a,b,c)=>'Hi '+a+',\n\nThank you for discussing '+b+' with me. '+c+'\n\nI appreciate your time and look forward to hearing about the next steps.\n\n'+state.name);
writer('Application follow-up','Company|Role|Date applied',(a,b,c)=>'Hello '+a+' recruiting team,\n\nI applied for '+b+' on '+c+'. Could you share any updates on the timeline or next steps?\n\nThank you,\n'+state.name);
writer('Rescheduling request','Contact|Current slot|Alternative slots',(a,b,c)=>'Dear '+a+',\n\nCould we reschedule my interview currently set for '+b+'? I am available at '+c+'. I apologize for the inconvenience and appreciate your flexibility.\n\n'+state.name);
writer('Alumni introduction','Alumnus name|College|Career topic',(a,b,c)=>'Hi '+a+', I’m '+state.name+' from '+b+'. I’m exploring '+c+' and would appreciate hearing about your experience. Would you have 15 minutes for a short conversation?');
writer('Project pitch','Problem|What you built|Result|Next improvement',(a,b,c,d)=>'The problem was '+a+'. I built '+b+'. The result was '+c+'. Next, I would '+d+'.');
writer('STAR answer builder','Situation|Responsibility|Action taken|Outcome',(a,b,c,d)=>'Situation — '+a+'\nTask — '+b+'\nAction — '+c+'\nResult — '+d);
writer('Professional introduction','Degree and college|Career interest|Project example|Goal',(a,b,c,d)=>'I’m '+state.name+', studying '+a+'. I’m interested in '+b+'. '+c+' My next goal is '+d+'.');
writer('Interview feedback request','Interviewer|Role|Area for feedback',(a,b,c)=>'Hi '+a+',\n\nThank you for considering me for '+b+'. If possible, I’d appreciate one suggestion for improving '+c+' before my next interview.\n\nBest,\n'+state.name);
const wordList=t=>t.trim().split(/\s+/).filter(Boolean), linesOf=t=>t.split(/\n+/).map(x=>x.trim()).filter(Boolean);
function coach(name,fn){utility('Text workshop',name,['Paste text'],fn)}
coach('Speaking duration',t=>wordList(t).length+' words · '+Math.ceil(wordList(t).length*60/130)+' seconds at an assumed 130 words per minute.');
coach('Long sentence finder',t=>t.split(/[.!?\n]+/).filter(x=>wordList(x).length>24).join('\n')||'No sentences longer than 24 words.');
coach('Weak opening detector',t=>linesOf(t).filter(x=>/^[•* -]*(responsible for|helped|worked on|involved in|assisted)/i.test(x)).join('\n')||'No listed weak openings found.');
coach('Achievement evidence',t=>{let l=linesOf(t),m=l.filter(x=>/\d/.test(x));return m.length+' of '+l.length+' lines include numbers. Review whether each figure describes genuine impact.\n'+m.join('\n')});
coach('Duplicate bullet remover',t=>[...new Map(linesOf(t).map(x=>[x.toLowerCase(),x])).values()].join('\n'));
coach('Bullet formatter',t=>linesOf(t).map(x=>'• '+x.replace(/^[•* -]+/,'')).join('\n'));
coach('Repeated opening words',t=>{let m=new Map;for(let l of linesOf(t)){let w=l.replace(/^[•* -]+/,'').split(/\s/)[0].toLowerCase();m.set(w,(m.get(w)||0)+1)}return [...m].filter(x=>x[1]>1).map(([w,n])=>w+' × '+n).join('\n')||'Each line has a different opening word.'});
coach('Contact redactor',t=>t.replace(/[\w.+-]+@[\w.-]+/g,'[email]').replace(/(?:\+?91[- ]?)?[6-9]\d{9}\b/g,'[phone]').replace(/https?:\/\/\S+/g,'[link]')+'\n\nReview manually for names, locations and other identifiers.');
coach('Filler word review',t=>{let words=t.toLowerCase().match(/\b(um|uh|basically|actually|literally|you know|sort of|kind of)\b/g)||[];return words.length+' possible fillers. Review in context.\n'+words.join(' · ')});
coach('Skills list cleaner',t=>[...new Map(t.split(/[,;\n]/).map(x=>x.trim()).filter(Boolean).map(x=>[x.toLowerCase(),x])).values()].join(' · '));
function checklist(name,items){toolSet.push({category:'Checklists',name,items:items.split('|')})}
checklist('Campus document folder','Confirm the required document list|Collect marksheets|Prepare student ID|Check resume file name|Keep application confirmation');
checklist('Online assessment setup','Confirm test time and rules|Check internet and browser|Test permitted equipment|Close unrelated applications|Keep support details available');
checklist('Interview day','Verify time zone and meeting link|Review role requirements|Prepare an introduction|Prepare two questions|Plan arrival time');
checklist('Company research','Read the official role listing|Identify core products|Review customers and competitors|Select a related project|Write a question for the team');
checklist('Project demonstration','Test the demo on a clean device|Prepare sample data|Explain your contribution|Prepare architecture notes|Keep a backup walkthrough');
checklist('Coding interview routine','Clarify input constraints|Walk through an example|Explain the approach|Write readable code|Test edge cases|State complexity');
checklist('Case interview routine','Clarify the objective|Define a structure|State assumptions|Calculate and check units|Summarize risks and recommendation');
checklist('Research discussion','Define the research gap|Explain your baseline|Justify the method|Interpret results|Discuss limitations and next steps');
checklist('Portfolio audit','Check public links|Add project descriptions|Document setup steps|Remove secrets and private data|Check mobile layout');
checklist('Offer review','Confirm role and location|Review fixed and variable pay|Check joining date|Read service commitments|List questions for HR');
function insight(name,action){utility('My reports',name,[],action)}
const quizLog=()=>state.history.filter(x=>x.type==='Quiz'),avgScore=xs=>pct(xs.reduce((n,x)=>n+x.score,0),xs.reduce((n,x)=>n+x.total,0));
insight('Seven-day score comparison',()=>{let a=quizLog();return 'This week · '+avgScore(a.filter(x=>x.date>=shiftDay(-6)))+'\nPrevious seven days · '+avgScore(a.filter(x=>x.date>=shiftDay(-13)&&x.date<shiftDay(-6)))});
insight('Mistakes by topic',()=>counts(ownKeys().map(([,x])=>x.q[0])));
insight('DSA topic coverage',()=>counts(state.solved.map(i=>coding[i]?.topic).filter(Boolean)));
insight('Difficulty breakdown',()=>['Easy','Medium','Hard'].map(l=>l+' · '+state.solved.filter(i=>coding[i]?.lvl===l).length+' solved out of '+coding.filter(x=>x.lvl===l&&!x.locked).length+' available').join('\n'));
insight('Application pipeline',()=>counts(state.jobs.map(j=>j.status)));
insight('Upcoming seven days',()=>calendarData().filter(x=>x.date>=today()&&x.date<=shiftDay(6)).map(x=>x.date+' · '+x.company+' · '+x.label).join('\n')||'No deadlines this week.');
insight('Interview round history',()=>counts(state.history.filter(x=>x.type==='Interview').map(x=>x.title)));
insight('Thirty-day consistency',()=>{let dates=Array.from({length:30},(_,i)=>shiftDay(-i));return dates.filter(activeDay).length+' active days out of 30.\n'+dates.filter(activeDay).join(', ')});
insight('Review forecast',()=>Array.from({length:7},(_,i)=>shiftDay(i)+' · '+ownKeys().filter(([,e])=>i===0?e.due<=today():e.due===shiftDay(i)).length+' due').join('\n'));
insight('Study plan balance',()=>{let p=plan(),r=p.days-Object.keys(p.done).length;return r+' incomplete days · '+round(r*state.minutes/60)+' planned hours remaining.\n'+stages().map(x=>x.name+' · '+Object.keys(p.done).filter(k=>+k>=x.start&&+k<=x.end).length+'/'+(x.end-x.start+1)).join('\n')});
function counts(xs){let result=new Map;xs.forEach(x=>result.set(x,(result.get(x)||0)+1));return [...result].sort((a,b)=>b[1]-a[1]).map(([n,v])=>n+' · '+v).join('\n')||'No activity recorded for this report yet.'}
let selectedUtility=-1,toolCategory='All',toolSearch='';
// Append only. Existing checklist records use the original catalog indices.
function addKit(category,button){
 return (name,tip,fields,action)=>{
  const spec=fields.split('|').map(s=>({type:s[0],label:s.slice(1)}))
  utility(category,name,spec.map(x=>x.label),action,tip)
  Object.assign(toolSet.at(-1),{spec,button})
 }
}
function requireKit(ok,msg){if(!ok)throw Error(msg)}
function figures(category){
 const add=addKit(category,'Calculate')
 return (name,tip,fields,fn)=>add(name,tip,fields.split('|').map(x=>'#'+x).join('|'),(...xs)=>{
  const values=num(...xs)
  requireKit(values.every(x=>x<=1e12),'Use smaller values.')
  const output=fn(...values)
  requireKit(!/Infinity|NaN/.test(output),'Check the inputs. Use a positive denominator.')
  return output
 })
}
function wholeKit(...xs){requireKit(xs.every(x=>Number.isInteger(x)&&x>0),'Use positive whole counts.')}
function rateKit(...xs){requireKit(xs.every(x=>x<=100),'Percentages must be between 0 and 100.')}
const rupees=n=>'₹'+round(n).toLocaleString('en-IN')
const offerKit=figures('Offer comparison')
offerKit('Fixed pay breakdown','Enter annual amounts in rupees. This estimates fixed cash before deductions.','Total CTC|Target variable pay|Employer contributions|Equity and other non-cash benefits',(a,b,c,d)=>{
 const x=a-b-c-d
 requireKit(x>=0,'Components exceed total CTC.')
 return rupees(x)+' fixed per year · '+rupees(x/12)+' per month'
})
offerKit('Bonus scenarios','Model a zero, expected and full payout. All amounts are annual.','Fixed pay (₹)|Target bonus (₹)|Expected payout (%)',(a,b,c)=>{rateKit(c);return 'No bonus  '+rupees(a)+'\nExpected  '+rupees(a+b*c/100)+'\nFull bonus  '+rupees(a+b)})
offerKit('Joining bonus crossover','Compare a one-time incentive with a higher recurring salary.','Offer A joining bonus (₹)|A monthly fixed (₹)|B monthly fixed (₹)',(a,b,c)=>c>b?'B first leads in month '+(Math.floor(a/(c-b))+1):'B never exceeds A under these assumptions.')
offerKit('City savings comparison','Compare monthly cash remaining after your estimated expenses.','A take-home (₹)|A costs (₹)|B take-home (₹)|B costs (₹)',(a,b,c,d)=>'A  '+rupees(a-b)+'\nB  '+rupees(c-d)+'\nAnnual difference (A minus B)  '+rupees(12*(a-b-c+d)))
offerKit('Relocation budget','Estimate the cash needed before your first salary, including refundable deposits.','Deposit (₹)|Travel and moving (₹)|First month expenses (₹)|Advance received (₹)',(a,b,c,d)=>rupees(Math.max(0,a+b+c-d))+' needed upfront')
offerKit('Commute impact','Estimate monthly travel time and cost for a hybrid role.','One-way minutes|Round trip cost (₹)|Office days per month',(a,b,c)=>{wholeKit(c);requireKit(c<=31,'Check days per month.');return round(a*c/30)+' hours · '+rupees(b*c)+' per month'})
offerKit('Internship surplus','Include housing and meals in monthly expenses.','Monthly stipend (₹)|Monthly expenses (₹)|Months|One-time expenses (₹)',(a,b,c,d)=>{wholeKit(c);let x=(a-b)*c-d;return rupees(Math.abs(x))+(x<0?' funding gap':' left over')})
offerKit('Equity vesting timeline','Model a cliff with monthly vesting from the start. Actual grant terms may vary.','Units granted|Total months|Cliff months|Months completed',(a,b,c,d)=>{wholeKit(a,b);requireKit(c<=b&&Number.isInteger(c)&&Number.isInteger(d),'Check month counts and cliff.');let v=d<c?0:Math.floor(a*Math.min(d,b)/b);return v+' vested · '+(a-v)+' unvested'})
offerKit('Weighted offer decision','Rate each role from 0 to 10. The remaining weight goes to learning.','Pay weight (%)|A pay score|A learning score|B pay score|B learning score',(w,a,b,c,d)=>{rateKit(w);requireKit(Math.max(a,b,c,d)<=10,'Scores must be 0–10.');let score=(x,y)=>round((w*x+(100-w)*y)/100);return 'A  '+score(a,b)+'/10\nB  '+score(c,d)+'/10'})
offerKit('Negotiation gap','Compare annual base salaries on the same basis.','Offered base (₹)|Target base (₹)',(a,b)=>{requireKit(a>0,'Enter a positive offer.');return b<=a?'Offer meets your target.':rupees(b-a)+' difference · '+pct(b-a,a)+' increase requested'})

const planKit=figures('Study planning')
planKit('Revision schedule','Space four reviews from today. Dates use India time.','First interval in days|Interval multiplier',(a,b)=>{wholeKit(a,b);requireKit(a*b**3<=3650,'Keep the longest interval within 10 years.');let day=0;return [0,1,2,3].map(i=>'Review '+(i+1)+'   '+shiftDay(day+=a*b**i)).join('\n')})
planKit('Focus block planner','Breaks fall between complete blocks.','Available minutes|Focus minutes|Break minutes',(a,b,c)=>{wholeKit(b);let n=Math.floor((a+c)/(b+c));return n+' blocks · '+n*b+' active minutes · '+(a-n*b-Math.max(0,n-1)*c)+' unused minutes'})
planKit('Backlog catch-up','Account for new work arriving each day.','Pending tasks|Tasks added per day|Tasks completed per day',(a,b,c)=>!a?'All caught up.':c<=b?'Complete at least '+(Math.floor(b)+1)+' per day to reduce the backlog.':Math.ceil(a/(c-b))+' days to catch up')
planKit('Topic time allocation','Divide study minutes using relative priorities.','Minutes|Coding weight|Aptitude weight|Interview weight',(a,b,c,d)=>{wholeKit(a);let s=b+c+d;requireKit(s>0,'Give at least one topic a weight.');let x=Math.round(a*b/s),y=Math.round(a*(b+c)/s);return 'Coding  '+x+' min\nAptitude  '+(y-x)+' min\nInterview  '+(a-y)+' min'})
planKit('Negative marking threshold','Compare your estimated chance of being correct with the break-even point.','Marks for correct|Loss for incorrect|Confidence (%)',(a,b,c)=>{rateKit(c);requireKit(a>0,'Enter positive marks.');return 'Break-even  '+pct(b,a+b)+'\nExpected marks  '+round((a*c-b*(100-c))/100)})
planKit('Timed paper checkpoints','Reserve review time and split the remaining time across three sections by marks.','Total minutes|Review minutes|Section A marks|Section B marks|Section C marks',(a,b,c,d,e)=>{requireKit(a>b&&c+d+e>0,'Check time and marks.');let m=(a-b)/(c+d+e);return 'Elapsed minutes\nFinish A  '+round(c*m)+'\nFinish B  '+round((c+d)*m)+'\nStart review  '+(a-b)})
planKit('Mock score recovery','Find the number of wrong answers to turn into correct ones.','Current score|Target score|Marks per correct|Penalty per error|Errors available',(a,b,c,d,e)=>{requireKit(c>0&&Number.isInteger(e),'Check marks and error count.');let n=Math.max(0,Math.ceil((b-a)/(c+d)));return n>e?'Correcting every error reaches only '+round(a+e*(c+d))+'.':n+' corrections needed'})
planKit('Practice time trend','Measure speed improvement on comparable problem sets.','Previous minutes|Previous problems|New minutes|New problems',(a,b,c,d)=>{wholeKit(b,d);requireKit(a>0,'Enter a positive baseline.');return round(c/d)+' min per problem · '+round(100*(1-c*b/(a*d)))+'% reduction in time'})
planKit('Attendance buffer','Estimate how many consecutive sessions you can miss while maintaining a threshold.','Attended|Held|Minimum (%)',(a,b,c)=>{wholeKit(b);rateKit(c);requireKit(a<=b&&Number.isInteger(a)&&c>0,'Check attendance and use a positive minimum.');return a*100<b*c?'Below threshold already.':Math.floor(100*a/c-b)+' sessions of buffer'})
planKit('Interview countdown','Plan preparation across the days before an interview. Excludes the interview day.','Days until interview|Unavailable days|Topics remaining|Minutes per topic',(a,b,c,d)=>{wholeKit(a,c,d);requireKit(Number.isInteger(b)&&a>b,'Leave at least one study day.');return 'Interview  '+shiftDay(a)+'\n'+Math.ceil(c/(a-b))+' topics on the busiest day · '+Math.ceil(c*d/(a-b))+' minutes per day on average'})

const readKit=addKit('Job descriptions','Analyse')
const linesKit=s=>s.split(/\n+|(?<=[.!?])\s+/).map(x=>x.trim()).filter(Boolean)
const termsKit=s=>[...new Set(s.toLowerCase().split(/[,\n;]+/).map(x=>x.trim()).filter(Boolean))]
const matchesKit=(s,re)=>linesKit(s).filter(x=>re.test(x)).join('\n')||'No matching lines found. Check the original posting.'
const postingKit='~Job description'
const mentionsKit=(s,k)=>(' '+s.toLowerCase()+' ').split(k).some((part,i,all)=>i<all.length-1&&!/[\p{L}\d]/u.test(part.at(-1))&&!/[\p{L}\d]/u.test(all[i+1][0]))
readKit('Required vs preferred','Sort lines by common hiring phrases. Confirm ambiguous wording with the employer.',postingKit,s=>'Required\n'+matchesKit(s,/\b(must|required|essential|mandatory|minimum)\b/i)+'\n\nPreferred\n'+matchesKit(s,/prefer|bonus|advantage|nice to have|desirable|plus\b/i))
readKit('Skill overlap across roles','Find shared priorities in two comma-separated lists.','~Role A skills|~Role B skills',(a,b)=>{
 let x=termsKit(a),y=termsKit(b),show=l=>l.join(', ')||'None'
 return 'Both  '+show(x.filter(k=>y.includes(k)))+'\nA only  '+show(x.filter(k=>!y.includes(k)))+'\nB only  '+show(y.filter(k=>!x.includes(k)))
})
readKit('Skill gap planner','Compare comma-separated skills. Match names exactly, ignoring case.','~Required skills|~Skills you can demonstrate',(a,b)=>{
 let x=termsKit(a),y=termsKit(b),g=x.filter(k=>!y.includes(k))
 return (x.length-g.length)+' of '+x.length+' covered\n'+g.map((k,i)=>'Week '+(i+1)+' · Build a small example using '+k+' and document one trade-off.').join('\n')
})
readKit('Eligibility highlights','Locate degree, batch, grade and experience constraints.',postingKit,s=>matchesKit(s,/degree|graduat|batch|backlog|CGPA|GPA|percent|experience|years?|semester|b\.?tech|masters?|bachelor|MBA/i))
readKit('Application instructions','Pull out submission steps and deadlines.',postingKit,s=>matchesKit(s,/apply|submit|deadline|before|by \d|last date|attach|send|register|closing|portal/i))
readKit('Work arrangement scan','Review location, travel and shift requirements.',postingKit,s=>matchesKit(s,/remote|hybrid|on.?site|office|relocat|shift|travel|location|weekend|time zone/i))
readKit('Posting caution flags','Review these phrases in context. This cannot verify the employer.',postingKit,s=>matchesKit(s,/\b(fee|deposit|payment|pay us|telegram|whatsapp|otp|password|bank details|unpaid|bond|penalty|guaranteed|training cost)\b/i))
readKit('Recurring job keywords','Count repeated terms of three or more characters, excluding common filler words.',postingKit,s=>{
 let freq=new Map()
 for(let k of s.toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g)||[]){
 k=k.replace(/[.-]+$/,'')
 if(!'the and for with are you will this our that have from work role your who can must team job'.split(' ').includes(k))freq.set(k,1+(freq.get(k)||0))
 }
 return [...freq].filter(x=>x[1]>1).sort((a,b)=>b[1]-a[1]).slice(0,15).map(([k,n])=>k+' × '+n).join('\n')||'No repeated keywords found.'
})
readKit('Project evidence map','Find the lines in your project notes that support each listed skill.','~Skills separated by commas|~Project notes',(a,b)=>termsKit(a).map(k=>k+' → '+(linesKit(b).find(s=>mentionsKit(s,k))||'Add a concrete example if you have one.')).join('\n'))
readKit('Responsibility rehearsal','Turn action-oriented lines into practice questions.',postingKit,s=>linesKit(s).filter(l=>/\b(build|design|develop|deliver|manage|implement|maintain|create|lead|support|work|analyse|analyze|collaborate|test|write|own|drive)\b/i.test(l)).slice(0,8).map(l=>'“'+l+'”\nWhich project shows this? What did you do and how did you measure success?').join('\n\n')||'Paste the responsibilities section with action verbs.')

const talkKit=addKit('Interview practice','Prepare')
talkKit('Story completeness review','Find clues for each STAR element. Review the flagged gaps yourself.','~Behavioural answer',s=>Object.entries({Situation:/during|when|while|project|team|at my/i,Task:/goal|needed|task|responsible|challenge|asked/i,Action:/\bi (led|built|ran|created|decided|changed|implemented|proposed|tested|organised|organized|worked)/i,Result:/result|improv|increas|decreas|reduc|saved|\d%|learned/i}).map(([k,r])=>k+' · '+(linesKit(s).find(l=>r.test(l))||'Check for missing detail')).join('\n'))
talkKit('Answer time budget','Divide a behavioural answer into context, task, action and result.','#Seconds available|#Words per minute',(s,w)=>{
 wholeKit(+s,+w)
 return ['Context','Task','Action','Result'].map((k,i)=>{let part=+s*[.15,.15,.45,.25][i];return k+' · '+round(part)+' sec · about '+Math.round(part*w/60)+' words'}).join('\n')
})
talkKit('Ownership check','Identify group claims that could use a specific personal contribution.','~Interview answer',s=>linesKit(s).filter(l=>/\b(we|our|team)\b/i.test(l)&&!/\b(i|my)\b/i.test(l)).join('\n')||'No group-only sentences found.')
talkKit('Project deep dive','Practise technical follow-ups based on a real project.','-Project|-Technology|-Alternative|-Constraint',(p,t,a,c)=>'Why did you choose '+t+' over '+a+' for '+p+'?\nHow did '+c+' affect your design?\nWhat would break first at ten times the load?\nHow would you test a migration to '+a+'?')
talkKit('Failure reflection','Build an honest account of a setback and the change it prompted.','-Setback|-Your responsibility|-Correction|-Evidence of change',(a,b,c,d)=>'One setback was '+a+'. My responsibility was '+b+'. I responded by '+c+'. The evidence that this changed my approach was '+d+'.')
talkKit('Case interview structure','Plan clarification, diagnosis and validation before recommending a change.','-Business problem|-Success metric|-Customer segment',(p,m,s)=>'Clarify the baseline and time horizon for '+m+'.\nBreak down “'+p+'” by acquisition, conversion and retention for '+s+'.\nWhich driver changed most? What evidence would disprove your explanation?\nTest one change and track '+m+' against a comparison group.')
talkKit('Research defence','Prepare viva questions about assumptions, baselines and limitations.','-Research claim|-Baseline|-Metric',(a,b,c)=>'What evidence supports “'+a+'”?\nWhy is '+b+' a fair comparison?\nWhere could '+c+' mislead you?\nWhich ablation would isolate your contribution?\nWhat would change your conclusion?')
talkKit('Questions for the interviewer','Prepare questions specific to the team and role.','-Role|-Team priority|-Skill',(a,b,c)=>'What would success in the first 90 days as a '+a+' look like?\nHow does the team measure progress on '+b+'?\nWhere does '+c+' come up most often?\nHow do new hires get feedback?')
talkKit('Practice question shuffle','Paste one question per line for a random mock round without repeats.','~Question list|#Round size',(s,n)=>{let q=[...new Set(s.split('\n').map(x=>x.trim()).filter(Boolean))];wholeKit(+n);requireKit(+n<=q.length,'Add more distinct questions or reduce the round size.');return shuffleStudy(q).slice(0,+n).map((x,i)=>(i+1)+'. '+x).join('\n')})
talkKit('Mock debrief','Rate the answer from 1 to 5 in each area and get a targeted next exercise.','#Clarity|#Specificity|#Evidence|#Relevance',(...xs)=>{
 let a=xs.map(Number);wholeKit(...a);requireKit(Math.max(...a)<=5,'Use 1–5.')
 return a.reduce((x,y)=>x+y,0)+'/20\n'+(Math.min(...a)===5?'Repeat with a shorter time limit.':['Clarity · Lead with your main point and cut the setup to two sentences.','Specificity · Name a decision and explain the alternative you rejected.','Evidence · Give a measurable result or a concrete observation.','Relevance · Link the outcome to a responsibility in the posting.'][a.indexOf(Math.min(...a))])
})

const connectKit=addKit('Networking','Create draft')
function outreach(name,fields,fn){
 connectKit(name,'Personalise the wording and verify the details before sending.',fields.split('|').map(x=>'-'+x).join('|'),(...xs)=>'Hi '+xs[0]+',\n\n'+fn(...xs.slice(1))+'\n\nBest,\n'+state.name)
}
outreach('Informational interview','Name|Career path|Specific topic',(p,t)=>'I’m exploring '+p+' and would love to understand '+t+'. Would you have 15 minutes next week to share your experience?')
outreach('Connection invitation','Name|Shared interest|Where you saw their work',(a,b)=>'I came across your work on '+a+' through '+b+'. I’m exploring the same area and would love to connect.')
outreach('Career fair reconnection','Name|Event|Conversation topic|Role',(a,b,c)=>'It was great meeting you at '+a+'. Our conversation about '+b+' made me curious about the '+c+' role. What would be a good next step?')
outreach('Mentorship request','Name|Specific goal|What you have tried',(a,b)=>'I’m working towards '+a+' and have already tried '+b+'. Would you be open to a short conversation about where to focus next?')
outreach('Portfolio feedback','Name|Project link|Area for feedback',(a,b)=>'I’ve put together a project at '+a+'. If you have time, could you point out one improvement to '+b+'?')
outreach('Reference permission','Name|Role|Shared project',(a,b)=>'I’m applying for '+a+'. Would you be comfortable serving as a reference based on our work on '+b+'? I can share the description and my resume first.')
outreach('Offer clarification','Name|Role|Unclear term',(a,b)=>'Thank you for the '+a+' offer. Could you clarify how '+b+' works and confirm the details in writing?')
outreach('Decision extension','Name|Role|Requested date|Reason',(a,b,c)=>'Thank you for offering me the '+a+' position. Would it be possible to respond by '+b+'? I’m asking because '+c+'.')
outreach('Salary counteroffer','Name|Role|Target annual base|Supporting evidence',(a,b,c)=>'I’m excited about the '+a+' opportunity. Given '+c+', would there be flexibility to bring the annual base to '+b+'? I’d be happy to discuss.')
outreach('Decline an offer','Name|Role|Something you appreciated',(a,b)=>'Thank you for the '+a+' offer. I especially appreciated '+b+'. After careful consideration, I’ve decided to decline. I hope we can stay in touch.')

function kitPrefs(){return studyData().toolPrefs??={stars:[],recent:[]}}
function openKit(i){
 const p=kitPrefs()
 p.recent=[i,...p.recent.filter(x=>x!==i)].slice(0,9)
 selectedUtility=i;save();render();window.scrollTo(0,0)
}
function starKit(i,el){
 const p=kitPrefs()
 p.stars=p.stars.includes(i)?p.stars.filter(x=>x!==i):[...p.stars,i]
 save()
 if(selectedUtility<0)$('#tilelist').innerHTML=toolTiles()
 else el.outerHTML=starButton(i)
}
function starButton(i){
 const on=kitPrefs().stars.includes(i)
 return '<button class="kitStar" aria-label="Favourite '+esc(toolSet[i].name)+'" aria-pressed="'+on+'" onclick="starKit('+i+',this)">'+(on?'★':'☆')+'</button>'
}
function toolTiles(){
 const p=kitPrefs()
 let ids=toolCategory==='Recent'?p.recent:toolCategory==='Favourites'?p.stars:toolSet.map((_,i)=>i)
 ids=ids.filter(i=>{
  const t=toolSet[i]
  return t&&(['All','Recent','Favourites'].includes(toolCategory)||(toolCategory==='New'?i>=50:t.category===toolCategory))&&toolSearch.trim().toLowerCase().split(/\s+/).every(k=>[t.name,t.category,t.tip,...(t.inputs||[])].join(' ').toLowerCase().includes(k))
 })
 if(!ids.length)return '<p class="kitEmpty">'+(toolSearch?'No matching tools. Try a different search or category.':toolCategory==='Recent'?'Open a tool to see it here.':'Select the star on a tool to save it here.')+'</p>'
 return '<p class="kitCount" role="status">'+ids.length+' tool'+(ids.length===1?'':'s')+'</p>'+ids.map(i=>{
  const t=toolSet[i]
  return '<div class="kitTile"><button class="tool-tile" onclick="openKit('+i+')"><small>'+t.category+(i>=50?' <b>New</b>':'')+'</small>'+esc(t.name)+'</button>'+starButton(i)+'</div>'
 }).join('')
}
function kitField(t,label,i){
 const type=t.spec?.[i].type||(label==='Paste text'?'~':t.category==='Calculators'?'#':'-')
 const attrs=' required id="util'+i+'" '
 return '<label class="field">'+esc(label)+(type==='~'?'<textarea '+attrs+'maxlength="12000"></textarea>':'<input '+attrs+(type==='#'?'type="number" min="0" step="any"':'maxlength="500"')+'>')+'</label>'
}
function careerTools(){
 const i=selectedUtility,t=toolSet[i]
 if(!t){
 const cats=['All','New','Favourites','Recent',...new Set(toolSet.map(x=>x.category))]
 return title('Career tools','Explore '+toolSet.length+' tools for placement preparation. Star your favourites for quick access.')+
 '<div class="kitHeader"><input type="search" aria-label="Search career tools" placeholder="Search by task, skill or topic" value="'+esc(toolSearch)+'" oninput="toolSearch=this.value;document.getElementById(\'tilelist\').innerHTML=toolTiles()"><div class="chiprow">'+cats.map(c=>'<button class="chip '+(c===toolCategory?'on':'')+'" aria-pressed="'+(c===toolCategory)+'" onclick="toolCategory=this.textContent;render()">'+c+'</button>').join('')+'</div></div><div class="grid" id="tilelist">'+toolTiles()+'</div>'
 }
 const back='<div class="actions">'+starButton(i)+'<button class="ghost small" onclick="selectedUtility=-1;render()">All tools</button></div>'
 const head=title(esc(t.name),esc(t.tip||t.category),back)
 if(t.items){
 const checked=(studyData().lists??={})[i]??=[]
 return head+'<div class="card quiz">'+t.items.map((item,j)=>'<div class="task"><input id="list'+j+'" type="checkbox" '+(checked[j]?'checked':'')+' onchange="studyData().lists[selectedUtility]['+j+']=this.checked;save();render()"><label for="list'+j+'">'+esc(item)+'</label></div>').join('')+'<p>'+checked.filter(Boolean).length+' of '+t.items.length+' complete</p></div>'
 }
 const action=t.button||({Calculators:'Calculate','Writing desk':'Create draft'}[t.category]||'Review text')
 const form=t.inputs.length?'<form class="stack" onsubmit="runTool(event)">'+t.inputs.map((label,j)=>kitField(t,label,j)).join('')+'<button>'+action+'</button><p role="alert" id="kitError"></p></form>':''
 const follow=t.category==='Networking'?'<form class="kitFollow" onsubmit="kitFollow(event)"><label class="field">Follow-up date<input required type="date" min="'+today()+'" id="kitDate" value="'+shiftDay(7)+'"></label><button class="soft">Add to placement calendar</button><small>Only the name, task and date are saved.</small></form>':''
 return head+'<div class="card quiz kitBody">'+form+'<div id="kitResult" '+(form?'hidden':'')+'><label class="field">Editable result<textarea id="toolOut">'+(form?'':esc(t.action()))+'</textarea></label><div class="actions"><button class="ghost small" onclick="copyTool()">Copy result</button><button class="ghost small" onclick="downloadKit()">Download text</button></div>'+follow+'</div></div>'
}
function runTool(e){
 e.preventDefault()
 const t=toolSet[selectedUtility],panel=$('#kitResult')
 try{
 const args=t.inputs.map((_,i)=>$('#util'+i).value.trim())
 requireKit(args.every(Boolean),'Complete all fields.')
 $('#toolOut').value=t.action(...args);$('#kitError').textContent='';panel.hidden=false;$('#toolOut').focus()
 }catch(err){panel.hidden=true;$('#kitError').textContent=err.message}
}
function kitFollow(e){
 e.preventDefault()
 const company=$('#util0').value.trim().slice(0,90),date=$('#kitDate').value,label='Follow up · '+toolSet[selectedUtility].name
 if(!company)return toast('Enter a contact name.')
 const events=studyData().events
 if(events.some(x=>x.company===company&&x.date===date&&x.label===label))return toast('Already on your calendar.')
 events.push({company,date,label});save();toast('Added to placement calendar.')
}
async function copyTool(){try{await navigator.clipboard.writeText($('#toolOut').value);toast('Copied.')}catch{$('#toolOut').select();toast('Use the copy command to copy the selected result.')}}
function downloadKit(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([$('#toolOut').value],{type:'text/plain;charset=utf-8'}))
 a.download=toolSet[selectedUtility].name.replace(/[^A-Za-z0-9]+/g,'-')+'.txt'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
// Let guests open the catalog directly from the landing page.
features.splice(2,0,['▦','Career tools','Compare offers, plan revision and prepare outreach with 100 free tools.','Career tools'])
if(page==='Landing')render()
