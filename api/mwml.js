import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const SESSION_SECONDS = 8 * 60 * 60;
const COOKIE_NAME = 'mwml_session';
const IMAGE_FILES = Object.freeze({
  cover: 'cover.jpg',
  donut: 'donut.jpg',
  photoshoot: 'photoshoot.jpg',
  'first-meet': 'first-meet.jpg',
  'first-proposal': 'first-proposal.jpg',
  'heart-break': 'heart-break.jpg',
  'checking-if-still-im-interested': 'checking-if-still-im-interested.jpg',
  'planning-for-second-proposal': 'planning-for-second-proposal.jpg',
  'again-rejected': 'again-rejected.jpg',
  'she-started-feel': 'she-started-feel.jpg',
  'just-2days-before-final-call': 'just-2days-before-final-call.jpg',
  'she-said-yes': 'she-said-yes.jpg',
  butterflies: 'butterflies.jpg',
  'official-date': 'official-date.jpg',
  taudaha: 'taudaha.jpg',
  'sketch-gift': 'sketch-gift.jpg',
  weightloss: 'weightloss.jpg',
  sp: 'sp.jpg',
  mamaghar: 'mamaghar.jpg',
  basantapur: 'basantapur.jpg',
  'coffee-date': 'coffee-date.jpg',
  froyo: 'froyo.jpg'
});
const MONTHS = new Set(['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']);

// Cloudinary authenticated delivery; fixed transformation and explicit JPEG output.
// This follows the documented manual delivery signing format. No SDK is required.
// Flat public IDs avoid folder/version ambiguity. Do not expose the signed URL.
const IMAGE_TRANSFORMATION = 'c_limit,q_85,w_1200';
const MAX_IMAGE_BYTES = 4_000_000;

function signedImageUrl(cloudName, apiSecret, publicId) {
  const path = IMAGE_TRANSFORMATION + '/' + publicId + '.jpg';
  const signature = createHash('sha256').update(path + apiSecret).digest('base64url').slice(0, 8);
  return `https://res.cloudinary.com/${cloudName}/image/authenticated/s--${signature}--/${path}`;
}

async function readLimitedImage(response) {
  if (Number(response.headers.get('content-length')) > MAX_IMAGE_BYTES) {
    await response.body?.cancel();
    throw new Error('Image exceeds limit');
  }
  if (!response.body) throw new Error('Missing image body');
  const reader = response.body.getReader();
  const chunks = [];
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_IMAGE_BYTES) {
        await reader.cancel();
        throw new Error('Image exceeds limit');
      }
      chunks.push(Buffer.from(value));
    }
    return Buffer.concat(chunks, length);
  } finally {
    reader.releaseLock();
  }
}

function configuredMemories() {
  const records = JSON.parse(process.env.MWML_MEMORIES_JSON || 'null');
  if (!Array.isArray(records) || records.length === 0 || !records.every(record =>
    record && Number.isInteger(record.year) && record.year > 0 && record.year <= 9999 &&
    MONTHS.has(record.month) && ['title', 'message', 'photoAlt'].every(key => typeof record[key] === 'string' && record[key].trim()) &&
    record.image !== 'cover' && Object.hasOwn(IMAGE_FILES, record.image) &&
    (record.lettering === undefined || (record.lettering &&
      ['date', 'dateLabel', 'title', 'message', 'footer'].every(key => typeof record.lettering[key] === 'string' && record.lettering[key].trim()))))) {
    throw new Error('MWML_MEMORIES_JSON must contain valid memory records.');
  }
  return records.map(({ year, month, title, message, photoAlt, image, lettering }) => ({
    year, month, title, message, photoAlt, photo: `/mwml?image=${image}`,
    ...(lettering ? { lettering: { date: lettering.date, dateLabel: lettering.dateLabel,
      title: lettering.title, message: lettering.message, footer: lettering.footer } } : {}),
  }));
}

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

async function protectedPage() {
  const manifest = JSON.parse(await readFile(resolve(process.cwd(), 'dist', '.vite', 'manifest.json'), 'utf8'));
  const entry = manifest['src/mwml-entry.tsx'];
  if (!entry || typeof entry.file !== 'string') throw new Error('MWML build entry is missing.');
  const styles = new Set();
  const visited = new Set();
  const collectStyles = item => {
    if (!item || visited.has(item)) return;
    visited.add(item);
    for (const css of item.css || []) styles.add(css);
    for (const key of item.imports || []) collectStyles(manifest[key]);
  };
  collectStyles(entry);
  const assetUrl = file => {
    if (typeof file !== 'string' || !/^assets\/[\w.-]+$/.test(file)) throw new Error('Invalid MWML build asset.');
    return `/${file}`;
  };
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Our little story | MWML</title>
${[...styles].map(file => `<link rel="stylesheet" href="${assetUrl(file)}">`).join('\n')}
<style>body{margin:0;background:#090d14;color:#f0e8d5}</style>
<script type="module" src="${assetUrl(entry.file)}"></script>
</head><body><div id="root"></div><noscript>Enable JavaScript to open our little story.</noscript></body></html>`;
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

  if (req.query?.memories !== undefined) {
    if (!authenticated) return res.status(401).send('Unauthorized');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (req.query.memories !== '1' || req.query.image !== undefined) {
      return res.status(400).send(JSON.stringify({ error: 'Invalid memory request' }));
    }
    try {
      return res.status(200).send(JSON.stringify({ memories: configuredMemories() }));
    } catch (error) {
      console.error('MWML memory configuration could not load:', error.message);
      return res.status(503).send(JSON.stringify({ error: 'Memories unavailable' }));
    }
  }

  if (req.query?.image !== undefined) {
    if (!authenticated) {
      return res.status(401).send('Unauthorized');
    }

    if (typeof req.query.image !== 'string' || !Object.hasOwn(IMAGE_FILES, req.query.image)) {
      return res.status(404).send('Image not found');
    }

    const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_SECRET } = process.env;
    if (!CLOUDINARY_CLOUD_NAME || !/^[a-zA-Z0-9_-]+$/.test(CLOUDINARY_CLOUD_NAME) || !CLOUDINARY_API_SECRET) {
      console.error('Cloudinary delivery credentials are not configured.');
      return res.status(503).send('Image unavailable');
    }

    try {
      // The request key has already passed the original server-side allowlist.
      const publicId = 'mwml-' + IMAGE_FILES[req.query.image].replace(/\.jpg$/, '');
      const signedUrl = signedImageUrl(CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_SECRET, publicId);
      const response = await fetch(signedUrl, {
        redirect: 'error',
        signal: AbortSignal.timeout(20000),
      });

      if (!response.ok || response.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'image/jpeg') {
        await response.body?.cancel();
        console.error('Cloudinary image delivery failed:', response.status);
        return res.status(502).send('Image unavailable');
      }
      const image = await readLimitedImage(response);
      if (image.length < 3 || image[0] !== 0xff || image[1] !== 0xd8 || image[2] !== 0xff) {
        return res.status(502).send('Image unavailable');
      }
      res.setHeader('Content-Type', 'image/jpeg');
      res.setHeader('Content-Length', image.length);
      return req.method === 'HEAD' ? res.status(200).end() : res.status(200).send(image);
    } catch {
      // Do not log the signed URL, API secret, or upstream response body.
      console.error('Cloudinary image download failed or exceeded the response limit.');
      return res.status(502).send('Image unavailable');
    }
  }

  if (!authenticated) return res.status(200).send(loginPage());
  try {
    const html = await protectedPage();
    res.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'self'; img-src 'self' data:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; connect-src 'self'; media-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
    return res.status(200).send(html);
  } catch (error) {
    console.error('MWML application build could not load:', error.message);
    return res.status(503).send(page('<h1>MWML unavailable</h1><p>The application build is not available yet.</p>'));
  }
}
