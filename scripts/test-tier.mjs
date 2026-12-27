import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
import vm from 'node:vm';
for(const pro of [false,true]){
const get=async p=>await worker.fetch(new Request('https://site.test'+p,{headers:{'oai-authenticated-user-id':'u','oai-authenticated-user-email':'test@example.com'}}),{PREMIUM_USER_IDS:pro?'u':''});
const root={innerHTML:''};
const ctx=vm.createContext({document:{documentElement:{dataset:{tier:pro?'pro':'free'}},querySelectorAll:()=>[],querySelector:s=>s==='#app'?root:null},localStorage:{getItem:()=>null,setItem:()=>{}},window:{scrollTo:()=>{}},console,assert,root,setTimeout:()=>0,clearTimeout(){},setInterval:()=>1,clearInterval(){},fetch:()=>new Promise(()=>{}),URLSearchParams,pro});
let home=await (await get('/')).text();assert(home.includes('data-tier="'+(pro?'pro':'free')+'"'));
for(let m of home.matchAll(/script src="([^"]+)"/g)){
 let body=await (await get('/'+m[1])).text();vm.runInContext(body,ctx,{filename:m[1]})
}
vm.runInContext(`
assert.equal(careerPaths.length,56)
assert.equal(Object.keys(pathCases).length,pro?56:0)
assert.equal(Object.keys(pathChallenges).length,pro?56:0)
assert.equal(Object.keys(pathLessons).length,56)
assert.equal(new Set(Object.values(pathLessons).flatMap(l=>l.skills.map(s=>s[1]))).size,168)
assert.equal(new Set(Object.values(pathLessons).map(l=>l.question)).size,56)
assert.equal(new Set(careerPaths.map(p=>p.id)).size,56)
assert.equal(new Set(careerPaths.map(p=>p.name)).size,56)
assert.equal(new Set(careerPaths.map(p=>p.group)).size,10)
go('Career paths')
assert(root.innerHTML.includes('56 of 56 career paths'))
pathQuery='frontend';assert.deepEqual(matchingPaths().map(p=>p.id).join(','),'frontend')
pathQuery='';pathGroup='Government & exams';assert.equal(matchingPaths().length,6)
pathGroup='All';pathFilter='Saved';assert.equal(matchingPaths().length,0)
togglePath('frontend');assert.equal(matchingPaths()[0].id,'frontend')
assert(progressData().study.savedCareerPaths.includes('frontend'))
togglePath('frontend');assert.equal(matchingPaths().length,0)
pathFilter='All';pathQuery='no matching career';assert.equal(matchingPaths().length,0)
pathQuery=''
for(const p of careerPaths){
 assert(jobCatalog.some(x=>x.name===p.job),p.job)
 assert.equal(p.tasks.length,3)
 assert.equal(new Set(p.tasks).size,3)
 if(pro)assert.equal(pathCases[p.id].length,2)
 pathOpen=p.id
 render()
 assert.equal(root.innerHTML.includes('Compare your answer'),pro)
 assert.equal(root.innerHTML.includes('View Pro options'),!pro)
 assert.equal(root.innerHTML.includes('Advanced portfolio project</h3>'),pro)
 assert(root.innerHTML.includes('Learn the essentials'),p.id)
 assert(root.innerHTML.includes('Knowledge check'),p.id)
 const lesson=pathLessons[p.id],questions=pathQuestions(p.id)
 assert.equal(lesson.skills.length,3,p.id)
 assert.equal(questions.length,4,p.id)
 for(let i=0;i<3;i++){
  togglePathSkill(p.id,i)
  assert(root.innerHTML.includes(esc(lesson.skills[i][0])))
 }
 assert.equal(skillCount(p.id),3)
 assert.equal(progressData().study.careerSkills[p.id],7)
 togglePathSkill(p.id,2);assert.equal(skillCount(p.id),2)
 for(const q of questions){
  assert.equal(q.options.length,3,p.id)
  assert.equal(new Set(q.options).size,3,p.id)
  assert(q.correct>=0&&q.correct<3)
  assert(q.feedback.length>15)
 }
 beginPathQuiz(p.id)
 selectPathAnswer(p.id,-1);nextPathQuestion(p.id);assert.equal(pathQuizRuns[p.id].at,0)
 for(let i=0;i<questions.length;i++){
  const q=questions[i],choice=(q.correct+1)%3
  selectPathAnswer(p.id,choice)
  selectPathAnswer(p.id,q.correct) // duplicate must not overwrite the original choice
  assert.equal(pathQuizRuns[p.id].answers.length,i+1)
  assert(root.innerHTML.includes('Review this concept'))
  nextPathQuestion(p.id)
 }
 assert(root.innerHTML.includes('Quiz complete'))
 assert.equal(pathQuizScores()[p.id].last,0)
 beginPathQuiz(p.id)
 for(const q of questions){selectPathAnswer(p.id,q.correct);assert(root.innerHTML.includes('Correct answer'));nextPathQuestion(p.id)}
 assert.equal(pathQuizScores()[p.id].last,4)
 assert.equal(pathQuizScores()[p.id].best,4)
 assert.equal(pathQuizScores()[p.id].attempts,2)
 beginPathQuiz(p.id)
 for(let i=0;i<questions.length;i++){
  selectPathAnswer(p.id,i===0?(questions[i].correct+1)%3:questions[i].correct)
  nextPathQuestion(p.id)
 }
 assert.equal(pathQuizScores()[p.id].last,3)
 assert.equal(pathQuizScores()[p.id].best,4)
 assert.equal(pathQuizScores()[p.id].attempts,3)
 for(let i=0;i<3;i++)togglePathProject(p.id,i)
 assert.equal(pathProjectProgress()[p.id],pro?7:undefined)
 if(pro)assert(root.innerHTML.includes('3/3 project checks complete'))
 for(let i=0;i<3;i++)markPath(p.id,i)
 assert(root.innerHTML.includes('3/3'))
 assert.equal(progressData().study.careerPaths[p.id],7)
 markPath(p.id,0)
 assert(root.innerHTML.includes('2/3'))
}
pathOpen='frontend';savePathDraft('frontend','<script>test</script>');render()
assert(root.innerHTML.includes('&lt;script&gt;test&lt;/script&gt;'))
assert.equal(progressData().study.careerDrafts.frontend,'<script>test</script>')
savePathDraft('frontend','x'.repeat(2000));assert.equal(pathDrafts().frontend.length,1000)
savePathDraft('frontend','');assert.equal(pathDrafts().frontend,undefined)
pathOpen='';pathFilter='In progress';assert.equal(matchingPaths().length,56)
markPath('frontend',0);pathFilter='Completed';assert.equal(matchingPaths().length,1)
pathFilter='Quiz completed';assert.equal(matchingPaths().length,56)
assert.equal(Object.keys(progressData().study.careerQuizScores).length,56)
pathFilter='All'
assert.equal(coding.length,1029);assert.equal(coding.filter(x=>x.solution).length,pro?1029:4);assert.equal(apt.length,pro?225:10);assert.equal(Object.keys(reports).length,pro?16:0);
for(let name of sections.flatMap(x=>x[1])){go(name);assert.ok(root.innerHTML.length>250,name);if(!pro&&gated.has(name))assert.ok(root.innerHTML.includes('Invite friends'),name)}
for(const i of [176,178]){jobOpen(i);assert.equal(root.innerHTML.includes("Unlock Pro with five referrals"),!pro)}
page='Daily test';let d=getTest(false);assert.equal(d.count,pro?10:3);beginScheduled(false);testAction(false,'pick',0);scoreScheduled(d);assert.equal(d.done,true);go('Weekly test');assert.equal(root.innerHTML.includes('Invite friends'),!pro)
`,ctx);
console.log('Access tier passed:',pro?'Pro':'Free','— 56 learning modules, 224 questions, 168 skill checkpoints, repeated quiz scoring and project permissions.');
}
