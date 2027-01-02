import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash, createHmac } from 'node:crypto';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import handler from '../api/mwml.js';

const password = 'test-only-long-password';
process.env.MWML_PASSWORD = password;
process.env.CLOUDINARY_CLOUD_NAME = 'demo';
process.env.CLOUDINARY_API_SECRET = 'test-only-secret';
process.env.MWML_MEMORIES_JSON = JSON.stringify([{year:2016,month:'June',title:'Sample',message:'Test',photoAlt:'Example',image:'first-meet'}]);
function cookie(expiry = Math.floor(Date.now()/1000)+1000) {
  return 'mwml_session='+expiry+'.'+createHmac('sha256',password).update('mwml:'+expiry).digest('hex');
}
async function call({method='GET',query={},body={},session}={}) {
  const response = {headers:{},code:0,data:null,setHeader(k,v){this.headers[k.toLowerCase()]=v;},status(n){this.code=n;return this;},send(v){this.data=v;return this;},end(){return this;}};
  await handler({method,query,body,headers:{cookie:session}},response);
  return response;
}
test('preserves login, session and logout', async () => {
  assert.equal((await call()).code,200);
  assert.equal((await call({method:'POST',body:{password:'wrong'}})).code,401);
  const login = await call({method:'POST',body:{password}});
  assert.equal(login.code,303);
  assert.match(login.headers['set-cookie'], /Path=\/mwml; HttpOnly; Secure; SameSite=Strict; Max-Age=28800/);
  assert.equal((await call({query:{memories:'1'},session:login.headers['set-cookie']})).code,200);
  assert.match((await call({method:'POST',body:{action:'logout'}})).headers['set-cookie'], /Max-Age=0/);
});
test('blocks unauthorized, expired, tampered and invalid keys before fetch', async () => {
  const orig = globalThis.fetch; let count=0;
  globalThis.fetch=async()=>{count++;throw Error('unexpected');};
  try {
    for (const session of [undefined,cookie(Math.floor(Date.now()/1000)-1),cookie()+'x']) {
      assert.equal((await call({query:{image:'cover'},session})).code,401);
      assert.equal((await call({query:{memories:'1'},session})).code,401);
    }
    for (const image of ['../cover','__proto__',['cover','cover'],'unknown']) {
      assert.equal((await call({query:{image},session:cookie()})).code,404);
    }
    assert.equal(count,0);
  } finally {globalThis.fetch=orig;}
});
test('memory JSON keeps same-origin photo endpoint and validation', async () => {
  const response=await call({query:{memories:'1'},session:cookie()});
  assert.deepEqual(JSON.parse(response.data).memories[0].photo,'/mwml?image=first-meet');
  assert.equal((await call({query:{memories:'1',image:'cover'},session:cookie()})).code,400);
  const before=process.env.MWML_MEMORIES_JSON;
  try {process.env.MWML_MEMORIES_JSON='[]';assert.equal((await call({query:{memories:'1'},session:cookie()})).code,503);}
  finally {process.env.MWML_MEMORIES_JSON=before;}
});
test('signed authenticated fetch returns JPEG only; no upstream URL to client',async()=>{
  const orig=globalThis.fetch;
  const jpeg=Uint8Array.from([255,216,255,217]);
  const path='c_limit,q_85,w_1200/mwml-first-meet.jpg';
  const sig=createHash('sha256').update(path+process.env.CLOUDINARY_API_SECRET).digest('base64url').slice(0,8);
  globalThis.fetch=async(url,options)=>{
    assert.equal(url,'https://res.cloudinary.com/demo/image/authenticated/s--'+sig+'--/'+path);
    assert.equal(options.redirect,'error');
    return new Response(jpeg,{headers:{'content-type':'image/jpeg'}});
  };
  try {
    const result=await call({query:{image:'first-meet'},session:cookie()});
    assert.equal(result.code,200);assert.deepEqual(result.data,Buffer.from(jpeg));
    assert.equal(result.headers['cache-control'],'private, no-store, max-age=0');
    assert.equal(result.headers['content-type'],'image/jpeg');assert.equal(result.headers.location,undefined);
    assert.equal((await call({method:'HEAD',query:{image:'first-meet'},session:cookie()})).data,null);
    globalThis.fetch=async()=>new Response('forbidden',{status:401});
    assert.equal((await call({query:{image:'cover'},session:cookie()})).code,502);
    globalThis.fetch=async()=>new Response('not jpeg',{headers:{'content-type':'image/jpeg'}});
    assert.equal((await call({query:{image:'cover'},session:cookie()})).code,502);
    globalThis.fetch=async()=>new Response(new Uint8Array(4_000_001),{headers:{'content-type':'image/jpeg'}});
    assert.equal((await call({query:{image:'cover'},session:cookie()})).code,502);
  } finally {globalThis.fetch=orig;}
});
test('protected page retains strict CSP and permits only same-origin media',async()=>{
  const cwd=process.cwd(), dir=await mkdtemp(join(tmpdir(),'mwml-'));
  try {
    await mkdir(join(dir,'dist','.vite'),{recursive:true});
    await writeFile(join(dir,'dist','.vite','manifest.json'),JSON.stringify({'src/mwml-entry.tsx':{file:'assets/mwml.js',css:['assets/mwml.css']}}));
    process.chdir(dir);
    const result=await call({session:cookie()});
    assert.equal(result.code,200);assert.match(result.data,/assets\/mwml.js/);
    assert.match(result.headers['content-security-policy'],/media-src 'self';/);
    assert.match(result.headers['content-security-policy'],/default-src 'none'/);
    assert.doesNotMatch(result.headers['content-security-policy'],/cloudinary|supabase/);
    assert.doesNotMatch((await call()).headers['content-security-policy'],/media-src/);
  } finally {process.chdir(cwd);await rm(dir,{recursive:true,force:true});}
});
