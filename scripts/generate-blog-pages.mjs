import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

const siteUrl = new URL(process.env.SITE_URL || "https://pujanadhikary.com.np");
if (!["http:", "https:"].includes(siteUrl.protocol) || siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash) {
  throw new Error("SITE_URL must be an HTTP(S) origin, such as https://example.com.");
}

const postsDirectory = path.resolve("src/content/posts");
const outputDirectory = path.resolve("dist/blog");
const template = await readFile("dist/index.html", "utf8");
const files = (await readdir(postsDirectory)).filter((file) => file.endsWith(".tsx"));
const server = await createServer({
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true, watch: { ignored: ["**/*"] } },
});

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function replaceRequired(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`Missing expected HTML tag: ${pattern}`);
  return html.replace(pattern, () => replacement);
}

try {
  await mkdir(outputDirectory, { recursive: true });
  const slugs = new Set();
  for (const file of files) {
    const { metadata } = await server.ssrLoadModule(`/src/content/posts/${file}`);
    if (!metadata || typeof metadata.slug !== "string" ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(metadata.slug) ||
        typeof metadata.title !== "string" || !metadata.title ||
        typeof metadata.description !== "string" || !metadata.description) {
      throw new Error(`Invalid blog metadata in ${file}.`);
    }
    if (slugs.has(metadata.slug)) throw new Error(`Duplicate blog slug: ${metadata.slug}`);
    slugs.add(metadata.slug);

    const title = escapeHtml(metadata.title);
    const description = escapeHtml(metadata.description);
    const url = escapeHtml(new URL(`/blog/${metadata.slug}`, siteUrl).href);
    const image = metadata.cover ? escapeHtml(new URL(metadata.cover, siteUrl).href) : null;
    let html = replaceRequired(template, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
    html = replaceRequired(html, /<meta name="description"[^>]*\/>/, `<meta name="description" content="${description}" />`);
    html = replaceRequired(html, /<meta property="og:title"[^>]*\/>/, `<meta property="og:title" content="${title}" />`);
    html = replaceRequired(html, /<meta property="og:description"[^>]*\/>/, `<meta property="og:description" content="${description}" />`);
    html = replaceRequired(html, /<meta property="og:type"[^>]*\/>/, '<meta property="og:type" content="article" />');
    const tags = [
      `<meta property="og:url" content="${url}" />`,
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
    ];
    if (image) {
      tags.push(`<meta property="og:image" content="${image}" />`);
      tags.push(`<meta name="twitter:image" content="${image}" />`);
    }
    html = replaceRequired(html, /<\/head>/, `    ${tags.join("\n    ")}\n  </head>`);
    await writeFile(path.join(outputDirectory, `${metadata.slug}.html`), html);
  }
  console.log(`Generated metadata for ${slugs.size} blog posts.`);
} finally {
  await server.close();
}
