import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { test } from 'node:test';

const base = new URL('../dist/', import.meta.url);
const read = (path) => readFile(new URL(path, base), 'utf8');
const readRoutes = async () => Array.from(
  (await read('sitemap.xml')).matchAll(/<loc>https:\/\/minoru\.bio\/([^<]*)<\/loc>/g),
  (match) => match[1],
);

function runLanguageScript(markup, pathname, options = {}) {
  const { languages, language, storedLanguage, storageThrows = false } = options;
  const script = Array.from(markup.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g), (match) => match[1])
    .find((content) => content.includes('japanesePath'));
  if (!script) return { redirects: [], home: null };
  const redirects = [];
  const events = {};
  const returnHome = {};
  const storage = {
    getItem(key) {
      if (storageThrows) throw new Error('storage unavailable');
      return key === 'minoru-language' ? storedLanguage : null;
    },
    setItem() {},
  };
  const context = {
    document: {
      querySelector: () => returnHome,
    },
    navigator: { languages, language },
    localStorage: storage,
    location: {
      pathname,
      search: '?source=test',
      hash: '#about',
      replace: (url) => redirects.push(url),
    },
    addEventListener: (name, callback) => { events[name] = callback; },
  };
  vm.runInNewContext(script, context);
  if (events.DOMContentLoaded) events.DOMContentLoaded();
  const home = returnHome.href ? {
    href: returnHome.href,
    lang: returnHome.lang,
    textContent: returnHome.textContent,
  } : null;
  return { redirects, home };
}

test('browser language selects a matching localized page with English fallback', async () => {
  const home = await read('index.html');
  const project = await read('projects/sifto/index.html');
  const japaneseHome = await read('ja/index.html');

  assert.deepEqual(runLanguageScript(home, '/', { languages: ['fr-CA', 'JA-jp'], language: 'fr-CA' }).redirects, ['/ja/?source=test#about']);
  assert.deepEqual(runLanguageScript(home, '/', { languages: ['en-US', 'ja-JP'], language: 'ja-JP' }).redirects, []);
  assert.deepEqual(runLanguageScript(project, '/projects/sifto/', { languages: ['ja-JP'], language: 'en' }).redirects, ['/ja/projects/sifto/?source=test#about']);
  assert.deepEqual(runLanguageScript(home, '/', { languages: ['fr-FR'], language: 'en-US' }).redirects, []);
  assert.deepEqual(runLanguageScript(home, '/', { languages: [], language: 'ja-JP' }).redirects, ['/ja/?source=test#about']);
  assert.deepEqual(runLanguageScript(home, '/', { language: 'de-DE' }).redirects, []);
  assert.deepEqual(runLanguageScript(japaneseHome, '/ja/', { languages: ['en-US'], language: 'en-US' }).redirects, []);
});

test('saved language choice takes precedence and browser detection survives storage errors', async () => {
  const home = await read('index.html');
  assert.deepEqual(runLanguageScript(home, '/', { languages: ['en-US'], language: 'en-US', storedLanguage: 'ja' }).redirects, ['/ja/?source=test#about']);
  assert.deepEqual(runLanguageScript(home, '/', { languages: ['ja-JP'], language: 'ja-JP', storedLanguage: 'en' }).redirects, []);
  assert.deepEqual(runLanguageScript(home, '/', { languages: ['ja-JP'], language: 'ja-JP', storageThrows: true }).redirects, ['/ja/?source=test#about']);
});

test('missing pages do not redirect based on the browser language', async () => {
  const missing = await read('404.html');
  const result = runLanguageScript(missing, '/missing', { languages: ['ja-JP'], language: 'ja-JP' });
  assert.deepEqual(result.redirects, []);
  assert.deepEqual(result.home, { href: '/ja/', lang: 'ja', textContent: '日本語のホームへ' });
});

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
  for (const slug of ['linkrovia', 'vistink', 'sifto', 'cycrio', 'miruba', 'trendivis']) {
    assert.ok(routes.has(`projects/${slug}/`));
  }
  for (const route of routes) {
    assert.match(route, /^(?:ja\/)?(?:projects\/[a-z0-9-]+\/)?$/);
    const alternate = route.startsWith('ja/') ? route.slice(3) : `ja/${route}`;
    assert.ok(routes.has(alternate), `Missing alternate route for ${route}`);
  }
  assert.match(await read('robots.txt'), /Sitemap: https:\/\/minoru\.bio\/sitemap\.xml/);
});

test('both home pages link to each project case study', async () => {
  const routes = new Set(await readRoutes());
  for (const prefix of ['', 'ja/']) {
    const home = await read(`${prefix}index.html`);
    for (const slug of ['linkrovia', 'vistink', 'sifto', 'cycrio', 'miruba', 'trendivis']) {
      const detail = `${prefix}projects/${slug}/`;
      assert.ok(home.includes(`href="/${detail}"`), `Missing home link to ${detail}`);
      assert.ok(routes.has(detail), `Missing sitemap entry for ${detail}`);
      const project = await read(`${detail}index.html`);
      assert.ok(project.includes(`href="https://github.com/enjoydarts/${slug}"`));
    }
  }
});

test('each project detail shows its technology stack within Technology choices', async () => {
  for (const route of await readRoutes()) {
    if (!route.includes('projects/')) continue;
    const markup = await read(`${route}index.html`);
    const section = markup.match(/<section aria-labelledby="choices-title">([\s\S]*?)<\/section>/)?.[1];
    assert.ok(section, `Missing Technology choices section on ${route}`);
    assert.match(section, /<h2 id="choices-title">[^<]+<\/h2>/);
    const heading = route.startsWith('ja/') ? '技術スタック' : 'Technology stack';
    assert.ok(section.includes(`<h3 class="case-stack-heading">${heading}</h3>`));
    const technologies = section.match(/<ul class="case-stack"[^>]*>([\s\S]*?)<\/ul>/)?.[1];
    assert.ok(technologies, `Missing technology list on ${route}`);
    assert.match(technologies, /<li>[^<]+<\/li>/, `Empty technology list on ${route}`);
    assert.match(section, /<p>[^<]+<\/p>/, `Missing explanatory copy on ${route}`);
  }
});

test('public host keeps the legacy social image URLs', async () => {
  await access(new URL('og.png', base));
  assert.match(await read('_redirects'), /^\/og\.png\.png\s+\/og\.png\s+301/m);
  assert.match(await read('_redirects'), /^\/images\/og\.png\s+\/og\.png\s+301/m);
});
