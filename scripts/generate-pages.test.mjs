import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const origin = new URL(process.env.SITE_URL || 'https://pujanadhikary.com.np').origin;

const projects = [
  ['qeleo', 'Qeleo: One Connected AI Ecosystem | Pujan Adhikary', '/qeleo-case-study/image8.png'],
  ['7en', '7en.ai: Designing for Agentic AI | Pujan Adhikary', '/7en-case-study/banner.png'],
  ['dg-learning', 'DG Learning: Designing a Learning Platform | Pujan Adhikary', '/dg-case-study/banner.png'],
];

function meta(html, attribute, name) {
  const tags = [...html.matchAll(/<meta\s+([^>]+)>/g)]
    .map((match) => match[1])
    .filter((tag) => tag.includes(`${attribute}="${name}"`));
  assert.equal(tags.length, 1, `Expected one ${name} tag`);
  const content = tags[0].match(/content="([^"]*)"/);
  assert.ok(content, `Missing content for ${name}`);
  return content[1];
}

for (const [slug, title, image] of projects) {
  test(`project ${slug} has shareable metadata and the app entry point`, async () => {
    const html = await readFile(`dist/project/${slug}.html`, 'utf8');
    assert.ok(html.includes(`<title>${title}</title>`));
    assert.equal(meta(html, 'property', 'og:title'), title);
    assert.equal(meta(html, 'property', 'og:url'), `${origin}/project/${slug}`);
    assert.equal(meta(html, 'property', 'og:image'), `${origin}${image}`);
    assert.equal(meta(html, 'property', 'og:type'), 'article');
    assert.equal(meta(html, 'name', 'twitter:title'), title);
    assert.equal(meta(html, 'name', 'twitter:image'), `${origin}${image}`);
    const description = meta(html, 'name', 'description');
    assert.ok(description.length > 0);
    assert.equal(meta(html, 'property', 'og:description'), description);
    assert.equal(meta(html, 'name', 'twitter:description'), description);
    assert.match(html, /<script type="module" crossorigin src="\/assets\//);
    if (slug === 'dg-learning') assert.match(description, /Academy&#39;s/);
  });
}

test('existing blog metadata remains post-specific', async () => {
  const html = await readFile('dist/blog/designing-7en-ai.html', 'utf8');
  assert.equal(meta(html, 'property', 'og:url'), `${origin}/blog/designing-7en-ai`);
  assert.equal(meta(html, 'property', 'og:title'), 'Designing 7en.ai: Making Complex AI Systems Feel Human');
  assert.equal(meta(html, 'property', 'og:image'), `${origin}/7en-case-study/banner.png`);
});
