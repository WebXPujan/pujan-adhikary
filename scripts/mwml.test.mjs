import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { createHmac } from 'node:crypto';
import handler from '../api/mwml.js';

async function request(method = 'GET', body, cookie, query = {}) {
  const response = {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    send(body) { this.body = body; return this; },
    end() { return this; },
  };
  await handler({ method, body, headers: { cookie }, query }, response);
  return response;
}

test('only MWML paths are rewritten to the protected handler', async () => {
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.deepEqual(config.rewrites, [
    { source: '/mwml', destination: '/api/mwml' },
    { source: '/mwml/', destination: '/api/mwml' },
    { source: '/(.*)', destination: '/' },
  ]);
});

test('MWML fails closed without a sufficiently strong configured password', async () => {
  const original = process.env.MWML_PASSWORD;
  try {
    delete process.env.MWML_PASSWORD;
    assert.equal((await request()).statusCode, 503);
    process.env.MWML_PASSWORD = 'short';
    assert.equal((await request()).statusCode, 503);
  } finally {
    if (original === undefined) delete process.env.MWML_PASSWORD;
    else process.env.MWML_PASSWORD = original;
  }
});

test('MWML protects content, validates sessions, and supports logout', async () => {
  const original = process.env.MWML_PASSWORD;
  try {
    process.env.MWML_PASSWORD = 'a-long-test-password';
    const locked = await request();
    assert.match(locked.body, /Enter the password/);
    assert.doesNotMatch(locked.body, /id="root"|type="module"/);
    assert.doesNotMatch(locked.body, /\/mwml\?image=cover/);
    assert.equal(locked.headers['Cache-Control'], 'private, no-store, max-age=0');

    const wrong = await request('POST', { password: 'wrong-password' });
    assert.equal(wrong.statusCode, 401);
    assert.doesNotMatch(wrong.body, /id="root"|type="module"/);
    assert.equal(wrong.headers['Set-Cookie'], undefined);

    const login = await request('POST', { password: process.env.MWML_PASSWORD });
    assert.equal(login.statusCode, 303);
    assert.match(login.headers['Set-Cookie'], /Path=\/mwml; HttpOnly; Secure; SameSite=Strict/);
    const cookie = login.headers['Set-Cookie'].split(';')[0];
    const unlocked = await request('GET', undefined, cookie);
    assert.match(unlocked.body, /id="root"/);
    assert.match(unlocked.body, /<script type="module" src="\/assets\/mwml-[\w-]+\.js"/);
    assert.match(unlocked.body, /<link rel="stylesheet" href="\/assets\//);
    assert.doesNotMatch(unlocked.body, /donut|photoshoot|SUPABASE_SECRET_KEY/);
    assert.match(unlocked.headers['Content-Security-Policy'], /img-src 'self'/);
    assert.match(unlocked.headers['Content-Security-Policy'], /script-src 'self'/);
    assert.doesNotMatch((await request('GET', undefined, `${cookie}0`)).body, /id="root"/);
    const expired = String(Math.floor(Date.now() / 1000) - 1);
    const expiredSignature = createHmac('sha256', process.env.MWML_PASSWORD).update(`mwml:${expired}`).digest('hex');
    assert.doesNotMatch((await request('GET', undefined, `mwml_session=${expired}.${expiredSignature}`)).body, /id="root"/);

    process.env.MWML_PASSWORD = 'a-different-long-password';
    assert.doesNotMatch((await request('GET', undefined, cookie)).body, /id="root"/);

    const logout = await request('POST', { action: 'logout' });
    assert.equal(logout.statusCode, 303);
    assert.match(logout.headers['Set-Cookie'], /Max-Age=0/);
    assert.equal((await request('PUT')).statusCode, 405);
  } finally {
    if (original === undefined) delete process.env.MWML_PASSWORD;
    else process.env.MWML_PASSWORD = original;
  }
});

test('MWML only serves allowed images to authenticated visitors', async () => {
  const originalPassword = process.env.MWML_PASSWORD;
  const originalUrl = process.env.SUPABASE_URL;
  const originalKey = process.env.SUPABASE_SECRET_KEY;
  const originalFetch = globalThis.fetch;
  try {
    process.env.MWML_PASSWORD = 'a-long-test-password';
    process.env.SUPABASE_URL = 'https://example.supabase.co';
    process.env.SUPABASE_SECRET_KEY = 'test-secret';
    let fetches = 0;
    globalThis.fetch = async (url) => {
      fetches += 1;
      assert.match(String(url), /\/mwml\/(cover|donut|photoshoot)\.jpg$/);
      return new Response(new Uint8Array([0xff, 0xd8, 0xff]), {
        headers: { 'Content-Type': 'image/jpeg' },
      });
    };

    for (const image of ['cover', 'donut', 'photoshoot']) {
      assert.equal((await request('GET', undefined, undefined, { image })).statusCode, 401);
    }
    assert.equal(fetches, 0);

    const login = await request('POST', { password: process.env.MWML_PASSWORD });
    const cookie = login.headers['Set-Cookie'].split(';')[0];
    assert.equal((await request('GET', undefined, cookie, { image: 'other' })).statusCode, 404);
    assert.equal(fetches, 0);

    for (const name of ['cover', 'donut', 'photoshoot']) {
      const image = await request('GET', undefined, cookie, { image: name });
      assert.equal(image.statusCode, 200);
      assert.equal(image.headers['Content-Type'], 'image/jpeg');
      assert.equal(image.headers['Cache-Control'], 'private, no-store, max-age=0');
      assert.deepEqual(image.body, Buffer.from([0xff, 0xd8, 0xff]));
    }
    assert.equal(fetches, 3);
    assert.equal((await request('GET', undefined, cookie, { image: '../cover.jpg' })).statusCode, 404);
    assert.equal((await request('GET', undefined, cookie, { image: '__proto__' })).statusCode, 404);
    assert.equal(fetches, 3);
  } finally {
    if (originalPassword === undefined) delete process.env.MWML_PASSWORD;
    else process.env.MWML_PASSWORD = originalPassword;
    if (originalUrl === undefined) delete process.env.SUPABASE_URL;
    else process.env.SUPABASE_URL = originalUrl;
    if (originalKey === undefined) delete process.env.SUPABASE_SECRET_KEY;
    else process.env.SUPABASE_SECRET_KEY = originalKey;
    globalThis.fetch = originalFetch;
  }
});

test('MWML returns server-configured memories only after authentication and fails closed on invalid configuration', async () => {
  const originalPassword = process.env.MWML_PASSWORD;
  const originalMemories = process.env.MWML_MEMORIES_JSON;
  try {
    process.env.MWML_PASSWORD = 'a-long-test-password';
    const memory = { year: 2020, month: 'July', title: 'Private test title', message: 'Private test note',
      photoAlt: 'Private test photo', image: 'donut',
      lettering: { date: 'encoded date', dateLabel: 'Accessible date', title: 'encoded title', message: 'encoded note', footer: 'encoded footer' } };
    process.env.MWML_MEMORIES_JSON = JSON.stringify([memory]);
    const locked = await request('GET', undefined, undefined, { memories: '1' });
    assert.equal(locked.statusCode, 401);
    assert.doesNotMatch(locked.body, /Private test/);
    const login = await request('POST', { password: process.env.MWML_PASSWORD });
    const cookie = login.headers['Set-Cookie'].split(';')[0];
    const response = await request('GET', undefined, cookie, { memories: '1' });
    assert.equal(response.statusCode, 200);
    assert.match(response.headers['Content-Type'], /application\/json/);
    assert.equal(response.headers['Cache-Control'], 'private, no-store, max-age=0');
    const { image, ...expected } = memory;
    assert.deepEqual(JSON.parse(response.body), { memories: [{ ...expected, photo: '/mwml?image=donut' }] });
    assert.equal((await request('GET', undefined, cookie, { memories: 'other' })).statusCode, 400);
    assert.equal((await request('GET', undefined, cookie, { memories: '1', image: 'cover' })).statusCode, 400);
    for (const config of [undefined, 'invalid JSON', '[]', JSON.stringify([{ ...memory, image: 'other' }]), JSON.stringify([{ ...memory, lettering: {} }])]) {
      if (config === undefined) delete process.env.MWML_MEMORIES_JSON;
      else process.env.MWML_MEMORIES_JSON = config;
      assert.equal((await request('GET', undefined, cookie, { memories: '1' })).statusCode, 503);
    }
    assert.equal((await request('GET', undefined, `${cookie}0`, { memories: '1' })).statusCode, 401);
  } finally {
    if (originalPassword === undefined) delete process.env.MWML_PASSWORD;
    else process.env.MWML_PASSWORD = originalPassword;
    if (originalMemories === undefined) delete process.env.MWML_MEMORIES_JSON;
    else process.env.MWML_MEMORIES_JSON = originalMemories;
  }
});

test('production assets contain the MWML UI but no preview or private memory content', async () => {
  const manifest = JSON.parse(await readFile(new URL('../dist/.vite/manifest.json', import.meta.url), 'utf8'));
  assert.ok(manifest['src/mwml-entry.tsx']?.isEntry);
  const files = (await readdir(new URL('../dist/assets/', import.meta.url))).filter(file => /\.(js|map)$/.test(file));
  for (const file of files) {
    const content = await readFile(new URL(`../dist/assets/${file}`, import.meta.url), 'utf8');
    assert.doesNotMatch(content, /Your photograph goes here|local styling preview|janavarI 2022|jaulaaJI 2020|sa\]po\]mbar 2026/);
  }
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /assets\/mwml-/);
  assert.ok(!(await readdir(new URL('../dist/', import.meta.url))).includes('mwml.html'));
});
