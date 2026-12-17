import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { getProfileStructuredData, personId } from '../src/lib/structured-data.ts';
import { copy, site } from '../src/lib/site.ts';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFile(new URL(path, dist), 'utf8');

async function readPage(route) {
  const markup = await read(`${route}index.html`);
  const head = markup.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  assert.ok(head, `Expected a head for /${route}`);
  const scripts = [...head.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter(([, attributes]) => /type="application\/ld\+json"/.test(attributes));
  assert.equal(scripts.length, 1, `Expected one JSON-LD script for /${route}`);
  const [, , payload] = scripts[0];
  assert.ok(!payload.includes('<'));
  return { markup, head, data: JSON.parse(payload) };
}

const titles = {
  en: 'Minoru Kitayama | Independent Software Engineer & Indie Developer',
  ja: copy.ja.profileTitle,
};
const descriptions = {
  en: 'Independent software engineer based in Japan.',
  ja: copy.ja.description,
};

test('profile JSON-LD uses shared Person and WebSite entities for both locales', () => {
  const pages = ['en', 'ja'].map((locale) => ({
    locale,
    data: getProfileStructuredData(locale, titles[locale], descriptions[locale]),
  }));
  const [english, japanese] = pages.map(({ data }) => data['@graph']);
  const [person, website, englishPage] = english;
  const [, japaneseWebsite, japanesePage] = japanese;

  for (const { data } of pages) {
    assert.equal(data['@context'], 'https://schema.org');
    assert.deepEqual(data['@graph'].map((node) => node['@type']), ['Person', 'WebSite', 'ProfilePage']);
  }

  assert.deepEqual(japanese[0], person);
  assert.deepEqual(japaneseWebsite, website);
  assert.equal(person['@id'], 'https://minoru.bio/#person');
  assert.equal(person.name, 'Minoru Kitayama');
  assert.equal(person.givenName, 'Minoru');
  assert.equal(person.familyName, 'Kitayama');
  assert.equal(person.alternateName, 'enjoydarts');
  assert.equal(person.url, 'https://minoru.bio/');
  assert.equal(person.jobTitle, 'Independent Software Engineer & Indie Developer');
  assert.ok(person.description);
  assert.equal(person.image, 'https://minoru.bio/images/avatar.png');
  assert.deepEqual(person.sameAs, [
    'https://github.com/enjoydarts',
    'https://x.com/enjoydarts',
    'https://enjoydarts.blog/',
    'https://zenn.dev/enjoydarts',
    'https://dev.to/enjoydarts',
  ]);
  assert.equal(new Set(person.sameAs).size, person.sameAs.length);
  assert.ok(person.sameAs.every((url) => /^https:\/\//.test(url)));
  assert.ok(!person.sameAs.some((url) => url.includes('enjoydarts.dev')));
  assert.ok(Array.isArray(person.knowsAbout) && person.knowsAbout.length > 0);
  assert.deepEqual(person.knowsLanguage, ['ja', 'en']);
  assert.equal(person.mainEntityOfPage['@id'], 'https://minoru.bio/#profilepage');
  for (const privateProperty of ['email', 'telephone', 'address', 'birthDate', 'gender']) {
    assert.ok(!(privateProperty in person), `unexpected private property ${privateProperty}`);
  }

  assert.equal(website['@id'], 'https://minoru.bio/#website');
  assert.equal(website.url, 'https://minoru.bio/');
  assert.equal(website.name, 'Minoru Kitayama');
  assert.equal(website.alternateName, 'enjoydarts');
  assert.deepEqual(website.inLanguage, ['en', 'ja']);
  assert.equal(website.publisher['@id'], person['@id']);

  for (const [page, locale, url, title, description] of [
    [englishPage, 'en', 'https://minoru.bio/', titles.en, descriptions.en],
    [japanesePage, 'ja', 'https://minoru.bio/ja/', titles.ja, descriptions.ja],
  ]) {
    assert.equal(page['@type'], 'ProfilePage');
    assert.equal(page['@id'], `${url}#profilepage`);
    assert.equal(page.url, url);
    assert.equal(page.name, title);
    assert.equal(page.description, description);
    assert.equal(page.dateModified, site.profileModifiedAt);
    assert.match(page.dateModified, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
    assert.equal(page.inLanguage, locale);
    assert.equal(page.isPartOf['@id'], website['@id']);
    assert.equal(page.mainEntity['@id'], person['@id']);
  }
});

test('home pages emit one safe JSON-LD graph matching helper metadata and contact details', async () => {
  for (const locale of ['en', 'ja']) {
    const route = locale === 'ja' ? 'ja/' : '';
    const { markup, head, data } = await readPage(route);
    const title = locale === 'ja' ? titles.ja : `${site.name} | ${site.role}`;
    assert.deepEqual(data, getProfileStructuredData(locale, title, copy[locale].description));
    assert.ok(head.includes(`rel="canonical" href="https://minoru.bio/${route}"`));
    assert.ok(markup.includes(`mailto:${site.email}`));
  }
});

test('localized project pages link their software entity to the shared Person', async () => {
  for (const locale of ['en', 'ja']) {
    const prefix = locale === 'ja' ? 'ja/' : '';
    for (const slug of ['linkrovia', 'vistink', 'sifto', 'cycrio', 'miruba', 'trendivis']) {
      const route = `${prefix}projects/${slug}/`;
      const { head, data: application } = await readPage(route);
      const canonical = `${site.url}/${route}`;
      assert.ok(head.includes(`rel="canonical" href="${canonical}"`));
      assert.equal(application['@type'], 'SoftwareApplication');
      assert.equal(application.url, canonical);
      assert.equal(application.author['@id'], personId);
    }
  }
});
