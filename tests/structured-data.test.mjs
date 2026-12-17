import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { getProfileStructuredData } from '../src/lib/structured-data.ts';
import { copy, site } from '../src/lib/site.ts';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFile(new URL(path, dist), 'utf8');

const titles = {
  en: 'Minoru Kitayama | Software Engineer & Indie Developer',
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
  assert.deepEqual(person.alternateName, ['enjoydarts', '@enjoydarts']);
  assert.equal(person.url, 'https://minoru.bio/');
  assert.equal(person.jobTitle, 'Software Engineer & Indie Developer');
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
  assert.deepEqual(person.knowsLanguage, ['ja']);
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
    assert.equal(page.inLanguage, locale);
    assert.equal(page.isPartOf['@id'], website['@id']);
    assert.equal(page.mainEntity['@id'], person['@id']);
  }
});

test('home pages emit one safe JSON-LD graph matching helper metadata and contact details', async () => {
  for (const locale of ['en', 'ja']) {
    const route = locale === 'ja' ? 'ja/' : '';
    const markup = await read(`${route}index.html`);
    const head = markup.match(/<head>([\s\S]*?)<\/head>/)?.[1];
    assert.ok(head, `${locale} page has a head`);
    const scripts = [...head.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
      .filter(([, attributes]) => /type="application\/ld\+json"/.test(attributes));
    assert.equal(scripts.length, 1, `${locale} page has one JSON-LD script in head`);

    const [, , payload] = scripts[0];
    assert.ok(!payload.includes('<'));
    const emitted = JSON.parse(payload);
    const title = locale === 'ja' ? titles.ja : `${site.name} | ${site.role}`;
    assert.deepEqual(emitted, getProfileStructuredData(locale, title, copy[locale].description));
    assert.ok(head.includes(`rel="canonical" href="https://minoru.bio/${route}"`));
    assert.ok(markup.includes(`mailto:${site.email}`));
  }
});
