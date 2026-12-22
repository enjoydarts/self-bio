import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { test } from 'node:test';
import { getPublicProjects } from '../src/lib/server/projects.ts';
import { copy, pagePath, site } from '../src/lib/site.ts';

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
  for (const slug of ['linkrovia', 'vistink', 'sifto', 'cycrio', 'miruba', 'trendivis', 'geologkit', 'pixovue']) {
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
    for (const slug of ['linkrovia', 'vistink', 'sifto', 'cycrio', 'miruba', 'trendivis', 'geologkit', 'pixovue']) {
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

test('Japanese home page has a localized document title', async () => {
  const english = await read('index.html');
  const japanese = await read('ja/index.html');
  const title = (markup) => markup.match(/<title>([^<]+)<\/title>/)?.[1];

  assert.ok(title(english));
  assert.equal(title(japanese), copy.ja.profileTitle);
  assert.notEqual(title(japanese), title(english));
  assert.ok(japanese.includes(`property="og:title" content="${copy.ja.profileTitle}"`));
  assert.ok(japanese.includes(`name="twitter:title" content="${copy.ja.profileTitle}"`));
});

test('llms.txt lists public projects and collaboration details', async () => {
  const content = await read('llms.txt');
  assert.match(content, /^# Minoru Kitayama/m);
  assert.match(content, /## Work with me/);
  assert.match(content, /Independent technical reviews and benchmarks/);
  assert.ok(content.includes(`${site.url}/#work-with-me`));
  for (const project of getPublicProjects()) {
    for (const locale of ['en', 'ja']) {
      assert.ok(content.includes(site.url + pagePath(locale, project.slug)));
    }
    assert.ok(content.includes(project.repository));
    assert.ok(content.includes(project.localized.en.description));
  }
});

test('project pages include localized shared header navigation and breadcrumbs', async () => {
  for (const locale of ['en', 'ja']) {
    const home = pagePath(locale);
    const alternate = locale === 'ja' ? 'en' : 'ja';
    const sections = ['', '#projects', '#writing', '#about', '#contact'];
    for (const project of getPublicProjects()) {
      const markup = await read(`${pagePath(locale, project.slug).slice(1)}index.html`);
      const header = markup.match(/<header class="site-header">[\s\S]*?<\/header>/)?.[0];
      assert.ok(header);
      assert.ok(header.includes(`class="wordmark" href="${home}"`));
      for (const [index, label] of copy[locale].nav.entries()) {
        assert.ok(header.includes(`<a href="${home + sections[index]}">${label}</a>`));
      }
      assert.ok(header.includes(`data-language-switch href="${pagePath(alternate, project.slug)}" lang="${alternate}"`));
      const breadcrumb = markup.match(/<nav class="breadcrumbs"[^>]*>[\s\S]*?<\/nav>/)?.[0];
      assert.ok(breadcrumb);
      assert.ok(breadcrumb.includes(`<a href="${home}">${copy[locale].nav[0]}</a>`));
      assert.ok(breadcrumb.includes(`<a href="${home}#projects">${copy[locale].nav[1]}</a>`));
      assert.ok(breadcrumb.includes(`aria-current="page"><span aria-hidden="true">›</span> ${project.name}</li>`));
    }
  }
});

test('home pages provide descriptive avatar text and section redirects', async () => {
  const redirects = await read('_redirects');
  for (const prefix of ['', 'ja/']) {
    const home = await read(`${prefix}index.html`);
    assert.ok(home.includes(`class="hero-avatar" src="/images/avatar.webp" width="50" height="50" alt="${site.name}"`));
    const localePrefix = prefix ? '/ja' : '';
    for (const section of ['projects', 'writing', 'about', 'contact']) {
      for (const suffix of ['', '/']) {
        assert.ok(redirects.includes(`${localePrefix}/${section}${suffix} ${localePrefix}/#${section} 301`));
      }
    }
  }
});
