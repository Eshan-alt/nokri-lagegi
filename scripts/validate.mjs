import assert from 'node:assert/strict';import worker from '../dist/server/index.js';
const home=await worker.fetch(new Request('https://example.test/'),{});assert.equal(home.status,200);assert.match(await home.text(),/account.js/);
const guestPaths=await (await worker.fetch(new Request('https://example.test/paths.js'),{})).text();
assert(guestPaths.includes('const pathLessons ='));
assert(guestPaths.includes('const pathChallenges = {}'));
assert(!guestPaths.includes('Build a fictional 20-record register'));
const anon=await worker.fetch(new Request('https://example.test/api/account'),{});assert.equal((await anon.json()).signedIn,false);
const denied=await worker.fetch(new Request('https://example.test/api/account/register',{method:'POST',body:'{}'}),{});assert.equal(denied.status,401);
console.log('Validated Worker, assets, and anonymous account API boundaries.');

const css=await worker.fetch(new Request('https://example.test/home.css'),{})
const etag=css.headers.get('etag')
assert(etag)
assert.equal((await worker.fetch(new Request('https://example.test/home.css',{headers:{'if-none-match':etag}}),{})).status,304)
for(const path of ['/', '/paths.js','/app.js','/plus.js','/bank.js']){
 const r=await worker.fetch(new Request('https://example.test'+path),{})
 assert.match(r.headers.get('cache-control'),/no-store/)
}
for(const privatePath of ['/.env','/.openai/hosting.json','/worker/index.js','/scripts/test-tier.mjs']){
 assert.equal((await worker.fetch(new Request('https://example.test'+privatePath),{})).status,404)
}
console.log('Asset revalidation, private response and route allowlist checks passed.')
