// Validate the published HTML, including links between languages. Optionally pass
// an older sitemap-0.xml to catch accidental route removals before deploying.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFileSync(new URL(path, dist), 'utf8');
const locations = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urls = locations(read('sitemap-index.xml')).flatMap((url) => locations(read(new URL(url).pathname.slice(1))));
const pages = new Set(urls);
assert(pages.size && pages.size === urls.length, 'Empty sitemap or duplicate URL');

const baseline = process.argv[2];
if (baseline) {
  const previous = locations(readFileSync(baseline, 'utf8'));
  assert(previous.length, 'Expected a URL sitemap');
  for (const url of previous) assert(pages.has(url), `Missing previously published URL: ${url}`);
  console.log(`Kept all ${previous.length} previously published URLs`);
}

const titles = new Map();
const descriptions = new Map();
const links = new Map();
const locale = (path) => path.match(/^\/(pt-br|es)\//)?.[1] ?? 'en';
for (const url of pages) {
  const { origin, pathname, search, hash } = new URL(url);
  assert.equal(origin, 'https://heronite.app');
  assert(!search && !hash && pathname.endsWith('/'), url);
  const html = read(pathname.slice(1) + 'index.html');
  const head = html.slice(0, html.indexOf('</head>'));
  assert.equal(head.match(/<link rel="canonical"/g)?.length, 1, url);
  assert(head.includes(`<link rel="canonical" href="${url}"`), url);
  assert(!head.includes('noindex'), url);
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
  const description = head.match(/<meta name="description" content="([^"]+)"/)?.[1]?.trim();
  for (const [field, value, seen] of [['title', title, titles], ['description', description, descriptions]]) {
    assert(value, `Missing ${field}: ${url}`);
    const key = locale(pathname) + ':' + value;
    assert(!seen.has(key), `Duplicate ${field}: ${url} and ${seen.get(key)}`);
    seen.set(key, url);
  }
  // Only follow real HTML links. Language pickers and hreflang must not hide orphan pages.
  const outgoing = new Set();
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    const target = new URL(href, url);
    if (target.origin === origin && locale(target.pathname) === locale(pathname)) {
      outgoing.add(origin + target.pathname);
    }
  }
  links.set(url, outgoing);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, url);
  const image = head.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert(image && existsSync(new URL(new URL(image).pathname.slice(1), dist)), `Missing social card: ${url}`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json);
  if (pathname === '/changelog/') continue; // Release notes are English only.
  const path = pathname.replace(/^\/(pt-br|es)\//, '/');
  for (const [lang, prefix] of [['en', ''], ['es', '/es'], ['pt-BR', '/pt-br'], ['x-default', '']]) {
    const alternate = origin + prefix + path;
    assert(pages.has(alternate) && head.includes(`hreflang="${lang}" href="${alternate}"`), `Missing ${lang} alternate: ${url}`);
  }
}
const reachable = new Set(['/', '/pt-br/', '/es/'].map((path) => 'https://heronite.app' + path));
for (const url of reachable) {
  for (const target of links.get(url) ?? []) {
    if (pages.has(target)) reachable.add(target);
  }
}
for (const url of pages) assert(reachable.has(url), `No internal link path from the local homepage: ${url}`);
console.log(`Checked SEO metadata and internal paths for ${pages.size} sitemap pages`);
