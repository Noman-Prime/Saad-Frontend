import { test } from 'node:test';
import assert from 'node:assert/strict';
import { api, money, ApiError } from '../lib/api.js';
test('formats prices for Pakistan',()=>{assert.match(money(450), /450/);assert.match(money(450), /Rs|PKR/i);});
test('API client uses the same-origin proxy and sends JSON',async t=>{
 const restore=globalThis.fetch;
 t.after(()=>{globalThis.fetch=restore;});
 globalThis.fetch=async(path,options)=>{
  assert.equal(path,'/api/auth/register');assert.equal(options.method,'POST');assert.equal(options.credentials,'same-origin');
  assert.equal(options.headers['Content-Type'],'application/json');assert.equal(JSON.parse(options.body).role,'vendor');
  return new Response(JSON.stringify({user:{id:'1',role:'vendor'}}),{status:201});
 };
 assert.equal((await api('/auth/register',{method:'POST',body:{role:'vendor'}})).user.role,'vendor');
});
test('API client surfaces safe server errors',async t=>{
 const restore=globalThis.fetch;t.after(()=>{globalThis.fetch=restore;});
 globalThis.fetch=async()=>new Response(JSON.stringify({error:'Please sign in.'}),{status:401});
 await assert.rejects(api('/auth/me'),e=>e instanceof ApiError&&e.status===401&&e.message==='Please sign in.');
});
