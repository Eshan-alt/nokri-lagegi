import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import {readFile} from 'node:fs/promises';import worker from '../dist/server/index.js';
const sqlite=new DatabaseSync(':memory:');sqlite.exec(await readFile(new URL('../drizzle/0000_accounts.sql',import.meta.url),'utf8'));
sqlite.exec(await readFile(new URL('../drizzle/0001_jobs.sql',import.meta.url),'utf8'));
const DB={prepare(sql){const stmt=sqlite.prepare(sql);let values=[];return{bind(...v){values=v;return this},async first(){return stmt.get(...values)||null},async run(){return {meta:{changes:Number(stmt.run(...values).changes)}}},async all(){return {results:stmt.all(...values)}}}}};
const headers={'oai-authenticated-user-id':'test-user','oai-authenticated-user-email':'test@example.com','origin':'https://example.test','content-type':'application/json'};
const req=async(path,method='GET',body,extraHeaders=headers)=>worker.fetch(new Request('https://example.test'+path,{method,headers:extraHeaders,...(body?{body:JSON.stringify(body)}:{})}),{DB});
const p={name:'Student',degree:'MBA',role:'Product Manager',company:'Amazon',minutes:'60',year:'2nd year',emailReminders:true};
const user=i=>({...headers,'oai-authenticated-user-id':'student-'+i,'oai-authenticated-user-email':'student-'+i+'@example.com'});
const insert=sqlite.prepare('INSERT INTO student_accounts (user_id,email,profile_json,progress_json,created_at,updated_at) VALUES (?,?,?,?,?,?)');
sqlite.exec('BEGIN');
for(let i=0;i<10000;i++)insert.run('student-'+i,'student-'+i+'@example.com',JSON.stringify({...p,name:'Student '+i}),JSON.stringify({study:{course:{days:90,level:'Beginner',done:{}}},solved:[i%4]}),42,42);
sqlite.exec('COMMIT');
assert.match(sqlite.prepare('EXPLAIN QUERY PLAN SELECT * FROM student_accounts WHERE user_id=?').get('student-1').detail,/INDEX/);
for(let i=0;i<10000;i++){
const r=await (await req('/api/account','GET',null,user(i))).json();
assert.equal(r.profile.name,'Student '+i);
assert.deepEqual(r.progress.solved,[i%4]);
if(i%10===0){assert.equal((await req('/api/account/progress','PUT',{profile:r.profile,progress:{solved:[0,1,2,3]}},user(i))).status,200)}
}
assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM student_accounts WHERE updated_at>42').get().n,1000);
console.log('Local SQLite simulation passed: 10,000 profiles and indexed account reads, 1,000 updates. Sequential only.');
