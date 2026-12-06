import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { test } from 'node:test';

const base = new URL('../dist/', import.meta.url);
const read = (path) => readFile(new URL(path, base), 'utf8');
const readRoutes = async () => Array.from(
  (await read('sitemap.xml')).matchAll(/<loc>https:\/\/minoru\.bio\/([^<]*)<\/loc>/g),
  (match) => match[1],
);

test('each localized page has reciprocal canonical, hreflang and share metadata', async () => {
  for (const route of await readRoutes()) {
    const markup = await read(`${route}index.html`);
    const localized = route.startsWith('ja/');
    const english = localized ? route.slice(3) : route;
    assert.ok(markup.includes(`<html lang="${localized ? 'ja' : 'en'}">`));
    assert.ok(markup.includes(`rel="canonical" href="https://minoru.bio/${route}"`));
    assert.ok(markup.includes(`hreflang="en" href="https://minoru.bio/${english}"`));
    assert.ok(markup.includes(`hreflang="ja" href="https://minoru.bio/ja/${english}"`));
    const og = markup.match(/property="og:image" content="https:\/\/minoru\.bio\/([^"]+)"/)?.[1];
    assert.ok(og);
    await access(new URL(og, base));
    assert.match(markup, /name="twitter:card" content="summary_large_image"/);
    assert.match(markup, /type="application\/ld\+json"/);
    assert.equal((markup.match(/<h1(?:\s|>)/g) ?? []).length, 1);
    const images = markup.matchAll(/<img\b[^>]*\bsrc="\/([^"?]+)"/g);
    for (const [, image] of images) await access(new URL(image, base));
  }
});

test('sitemap contains every localized page and no legacy OGP routes', async () => {
  const routes = new Set(await readRoutes());
  assert.ok(routes.has('') && routes.has('ja/'));
  for (const slug of ['linkrovia', 'vistink', 'sifto', 'cycrio']) {
    assert.ok(routes.has(`projects/${slug}/`));
  }
  for (const route of routes) {
    assert.match(route, /^(?:ja\/)?(?:projects\/[a-z0-9-]+\/)?$/);
    const alternate = route.startsWith('ja/') ? route.slice(3) : `ja/${route}`;
    assert.ok(routes.has(alternate), `Missing alternate route for ${route}`);
  }
  assert.match(await read('robots.txt'), /Sitemap: https:\/\/minoru\.bio\/sitemap\.xml/);
});

test('both home pages link to their Sifto and Cycrio case studies', async () => {
  const routes = new Set(await readRoutes());
  for (const prefix of ['', 'ja/']) {
    const home = await read(`${prefix}index.html`);
    for (const slug of ['sifto', 'cycrio']) {
      const detail = `${prefix}projects/${slug}/`;
      assert.ok(home.includes(`href="/${detail}"`), `Missing home link to ${detail}`);
      assert.ok(routes.has(detail), `Missing sitemap entry for ${detail}`);
      const project = await read(`${detail}index.html`);
      assert.ok(project.includes(`href="https://github.com/enjoydarts/${slug}"`));
    }
  }
});

test('public host keeps the legacy social image URLs', async () => {
  await access(new URL('og.png', base));
  assert.match(await read('_redirects'), /^\/og\.png\.png\s+\/og\.png\s+301/m);
  assert.match(await read('_redirects'), /^\/images\/og\.png\s+\/og\.png\s+301/m);
});
