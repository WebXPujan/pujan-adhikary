import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

const SESSION_SECONDS = 8 * 60 * 60;
const COOKIE_NAME = 'mwml_session';

function digest(value) {
  return createHash('sha256').update(value).digest();
}

function signature(expiry, password) {
  return createHmac('sha256', password).update(`mwml:${expiry}`).digest('hex');
}

function isAuthenticated(cookieHeader, password) {
  const cookie = (cookieHeader || '').split(';').map(part => part.trim())
    .find(part => part.startsWith(`${COOKIE_NAME}=`));
  if (!cookie) return false;
  const token = cookie.slice(COOKIE_NAME.length + 1);
  const match = /^(\d{10})\.([a-f0-9]{64})$/.exec(token);
  if (!match) return false;
  const expiry = Number(match[1]);
  const now = Math.floor(Date.now() / 1000);
  if (expiry <= now || expiry > now + SESSION_SECONDS) return false;
  return timingSafeEqual(Buffer.from(match[2], 'hex'), Buffer.from(signature(match[1], password), 'hex'));
}

function page(content) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>MWML | Pujan Adhikary</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; background: #f5f4f0; color: #242421; font-family: system-ui, sans-serif; }
    main { width: min(100%, 440px); padding: clamp(28px, 6vw, 48px); border: 1px solid #d6d4ce; border-radius: 20px; background: #fff; }
    .eyebrow { color: #77756e; font-size: 12px; letter-spacing: .14em; text-transform: uppercase; }
    h1 { margin: 12px 0; font-family: Georgia, serif; font-size: 40px; font-weight: normal; }
    p { line-height: 1.6; color: #64625c; }
    label { display: block; margin-top: 28px; font-size: 14px; font-weight: 600; }
    input { width: 100%; margin-top: 8px; padding: 13px; border: 1px solid #aaa8a1; border-radius: 8px; font: inherit; }
    button { margin-top: 16px; padding: 13px 20px; border: 0; border-radius: 8px; background: #242421; color: white; font: inherit; cursor: pointer; }
    button:focus-visible, input:focus-visible, a:focus-visible { outline: 3px solid #92714d; outline-offset: 3px; }
    .error { color: #a42d26; font-size: 14px; }
    .cover { display: block; width: 100%; height: auto; border-radius: 12px; }
    a { color: inherit; }
  </style>
</head>
<body><main>${content}</main></body>
</html>`;
}

function loginPage(error = false) {
  return page(`<span class="eyebrow">Private page</span>
    <h1>MWML</h1>
    <p>Enter the password to continue.</p>
    <form method="post" action="/mwml">
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required autofocus>
      ${error ? '<p class="error" role="alert">Incorrect password. Please try again.</p>' : ''}
      <button type="submit">Unlock page</button>
    </form>`);
}

function protectedPage() {
  return page(`<span class="eyebrow">Private page</span>
    <h1>MWML</h1>
    <p>This private page is ready for your content.</p>
    <img class="cover" src="/mwml?image=cover" alt="MWML cover image">
    <form method="post" action="/mwml">
      <input type="hidden" name="action" value="logout">
      <button type="submit">Lock page</button>
    </form>
    <p><a href="/">Back to home</a></p>`);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  const password = process.env.MWML_PASSWORD;
  if (!password || password.length < 16 || password.length > 1024) {
    console.error('MWML_PASSWORD must be configured with 16 to 1024 characters.');
    return res.status(503).send(page('<h1>MWML unavailable</h1><p>This page has not been configured yet.</p>'));
  }

  if (req.method === 'POST') {
    if (req.body?.action === 'logout') {
      res.setHeader('Set-Cookie', `${COOKIE_NAME}=; Path=/mwml; HttpOnly; Secure; SameSite=Strict; Max-Age=0`);
      res.setHeader('Location', '/mwml');
      return res.status(303).end();
    }

    const submitted = req.body?.password;
    if (typeof submitted !== 'string' || submitted.length > 1024 ||
        !timingSafeEqual(digest(submitted), digest(password))) {
      return res.status(401).send(loginPage(true));
    }

    const expiry = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
    const token = `${expiry}.${signature(String(expiry), password)}`;
    res.setHeader('Set-Cookie', `${COOKIE_NAME}=${token}; Path=/mwml; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_SECONDS}`);
    res.setHeader('Location', '/mwml');
    return res.status(303).end();
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD, POST');
    return res.status(405).send(page('<h1>Method not allowed</h1>'));
  }

  const authenticated = isAuthenticated(req.headers.cookie, password);

  if (req.query?.image !== undefined) {
    if (!authenticated) {
      return res.status(401).send('Unauthorized');
    }

    // Only this explicitly allowed image can be requested.
    if (req.query.image !== 'cover') {
      return res.status(404).send('Image not found');
    }

    const { SUPABASE_URL, SUPABASE_SECRET_KEY } = process.env;
    if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
      console.error('Supabase credentials are not configured.');
      return res.status(503).send('Image unavailable');
    }

    try {
      const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
        auth: { persistSession: false, autoRefreshToken: false },
      });

      const { data, error } = await supabase.storage
        .from('mwml')
        .download('cover.jpg');

      if (error || !data || data.type !== 'image/jpeg') {
        console.error('Could not download the MWML image:', error?.message);
        return res.status(502).send('Image unavailable');
      }

      res.setHeader('Content-Type', 'image/jpeg');
      return res.status(200).send(Buffer.from(await data.arrayBuffer()));
    } catch (error) {
      console.error('Could not download the MWML image:', error);
      return res.status(502).send('Image unavailable');
    }
  }

  return res.status(200).send(authenticated ? protectedPage() : loginPage());
}
