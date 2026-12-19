import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import {readFile} from 'node:fs/promises';import worker from '../dist/server/index.js';
const sqlite=new DatabaseSync(':memory:');sqlite.exec(await readFile(new URL('../drizzle/0000_accounts.sql',import.meta.url),'utf8'));
sqlite.exec(await readFile(new URL('../drizzle/0001_jobs.sql',import.meta.url),'utf8'));
const DB={prepare(sql){const stmt=sqlite.prepare(sql);let values=[];return{bind(...v){values=v;return this},async first(){return stmt.get(...values)||null},async run(){return {meta:{changes:Number(stmt.run(...values).changes)}}},async all(){return {results:stmt.all(...values)}}}}};
const headers={'oai-authenticated-user-id':'test-user','oai-authenticated-user-email':'test@example.com','origin':'https://example.test','content-type':'application/json'};
const req=async(path,method='GET',body,extraHeaders=headers)=>worker.fetch(new Request('https://example.test'+path,{method,headers:extraHeaders,...(body?{body:JSON.stringify(body)}:{})}),{DB});
let a=await req('/api/account');assert.equal((await a.json()).registered,false);
const p={name:'Student',degree:'MBA',role:'Product Manager',company:'Amazon',minutes:'60',year:'2nd year',emailReminders:true};
a=await req('/api/account/register','POST',{profile:p});assert.equal(a.status,200);let j=await a.json();assert.equal(j.registered,true);assert.equal(j.profile.year,'2nd year');assert.equal(j.emailVerified,false);
a=await req('/api/account/progress','PUT',{profile:p,progress:{study:{events:[{company:'Example'}],careerSkills:{frontend:7},careerQuizScores:{frontend:{last:3,best:4,attempts:2}},careerProjects:{frontend:3}},solved:[1,2],notes:[{t:'Study'}]}});assert.equal(a.status,200);
a=await req('/api/account');j=await a.json(); assert.equal(j.progress.study.events[0].company,'Example');assert.deepEqual(j.progress.solved,[1,2]);assert.equal(j.progress.study.careerSkills.frontend,7);assert.deepEqual(j.progress.study.careerQuizScores.frontend,{last:3,best:4,attempts:2});assert.equal(j.progress.study.careerProjects.frontend,3);assert.equal(j.profile.emailReminders,true);
a=await req('/api/account/send-code','POST',{});assert.equal(a.status,503);
a=await req('/api/account','GET',null,{...headers,'oai-authenticated-user-id':'other'});assert.equal((await a.json()).registered,false);
a=await req('/api/account/register','POST',{profile:p},{...headers,origin:'https://other.test'});assert.equal(a.status,403);
console.log('Authenticated account, persistence, year, reminder preference, isolation, CSRF, and disabled email verification validated.');
const jobs=(path,data,h=headers)=>req('/api/jobs/'+path,data?'POST':'GET',data,h);
const {code}=await (await jobs('invite')).json()
assert.equal(code.length,36)
for(let i=1;i<=5;i++){
 const h={...headers,'oai-authenticated-user-id':'guest'+i,'oai-authenticated-user-email':'guest'+i+'@example.org'}
 for(let j=0;j<2;j++)assert.equal((await req('/api/account/register','POST',{profile:p,invite:code},h)).status,200)
 assert.equal((await (await jobs('invite')).json()).count,i)
 assert.equal((await jobs('pro')).status,i===5?200:403)
}
const reward=await (await jobs('invite')).json()
assert(Math.abs(reward.until-Date.now()-30*86400000)<30000)
assert((await (await req('/')).text()).includes('data-tier="pro"'));assert((await (await req('/paths.js')).text()).includes('Build a fictional 20-record register'))
sqlite.exec('UPDATE invite_uses SET joined=joined-31*86400000')
assert.equal((await jobs('pro')).status,403)
assert(!(await (await req('/paths.js')).text()).includes('Build a fictional 20-record register'))
assert.equal((await jobs('post',{kind:'forum',body:'What is the correct syllabus?'})).status,200)
const post=(await (await jobs('board')).json()).posts[0]
assert.equal((await jobs('post',{kind:'forum',body:'Try the official exam notice.',parent:post.id})).status,200)
assert.equal((await jobs('post',{kind:'Employer listing',body:'Test employer'})).status,200)
assert.equal((await (await jobs('orders')).json()).orders.length,1)
assert.equal((await jobs('admin')).status,403)
assert.equal((await (await jobs('board')).json()).posts.length,2)
assert.equal((await jobs('delete',{id:post.id})).status,200)
console.log('Referral deduplication, five-account activation, 30-day expiry, forum and service privacy passed.')
assert.equal((await jobs('post',{kind:'Mentor call',body:'Engineering · Mock interview · Weekends'})).status,200)
assert((await (await jobs('orders')).json()).orders.some(o=>o.kind==='Mentor call'))
const realFetch=globalThis.fetch
try{
 globalThis.fetch=async()=>{throw Error('Offline')}
 assert.equal((await (await req('/api/public-jobs')).json()).unavailable,true)
 globalThis.fetch=async()=>Response.json([{text:'QA',hostedUrl:'https://jobs.lever.co/meesho/aa-bb',categories:{location:'India'}},{text:'Other host',hostedUrl:'https://example.org/meesho/aa-bb'}])
 const feedData=await (await req('/api/public-jobs')).json()
 assert.equal(feedData.jobs.length,1)
 assert.equal(feedData.jobs[0].location,'India')
}finally{globalThis.fetch=realFetch}
console.log('Mentor intake and simulated offline and online job feed checks passed.')
