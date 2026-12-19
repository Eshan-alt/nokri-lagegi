import assert from 'node:assert/strict';import worker from '../dist/server/index.js';
const home=await worker.fetch(new Request('https://example.test/'),{});assert.equal(home.status,200);assert.match(await home.text(),/account.js/);
const guestPaths=await (await worker.fetch(new Request('https://example.test/paths.js'),{})).text();
assert(guestPaths.includes('const pathLessons ='));
assert(guestPaths.includes('const pathChallenges = {}'));
assert(!guestPaths.includes('Build a fictional 20-record register'));
const anon=await worker.fetch(new Request('https://example.test/api/account'),{});assert.equal((await anon.json()).signedIn,false);
const denied=await worker.fetch(new Request('https://example.test/api/account/register',{method:'POST',body:'{}'}),{});assert.equal(denied.status,401);
console.log('Validated Worker, assets, and anonymous account API boundaries.');
