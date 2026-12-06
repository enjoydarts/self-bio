import assert from 'node:assert/strict';
import test from 'node:test';
import { getWriting } from '../src/lib/server/writing.ts';

const blogLinkrovia = 'https://enjoydarts.blog/archives/1003';
const devLinkrovia = 'https://dev.to/enjoydarts/i-built-a-url-shortener-that-lives-in-your-cloudflare-account-4old';

test('offline writing retains all sources and orders both locales by publication date', async (context) => {
  const previousValue = process.env.WRITING_OFFLINE;
  process.env.WRITING_OFFLINE = '1';
  context.after(() => {
    if (previousValue === undefined) {
      delete process.env.WRITING_OFFLINE;
    } else {
      process.env.WRITING_OFFLINE = previousValue;
    }
  });
  const fetchFeeds = context.mock.method(globalThis, 'fetch', async () => new Response('', { status: 503 }));

  const [english, japanese] = await Promise.all([getWriting('en'), getWriting('ja')]);

  assert.equal(fetchFeeds.mock.callCount(), 0);
  for (const posts of [english, japanese]) {
    assert.deepEqual(new Set(posts.map((post) => post.source)), new Set(['DEV', 'Blog', 'Zenn']));
    const dates = posts.map((post) => post.date);
    assert.deepEqual(dates, dates.toSorted((a, b) => b.localeCompare(a)));
    assert.deepEqual(posts.filter((post) => post.topic === 'linkrovia').map((post) => post.url), [devLinkrovia, blogLinkrovia]);
  }
});

test('a partial feed outage keeps snapshots while valid items refresh without URL duplicates', async (context) => {
  const previousValue = process.env.WRITING_OFFLINE;
  delete process.env.WRITING_OFFLINE;
  context.after(() => {
    if (previousValue !== undefined) {
      process.env.WRITING_OFFLINE = previousValue;
    }
  });
  const fetchFeeds = context.mock.method(globalThis, 'fetch', async (input) => {
    const url = new URL(String(input));
    if (url.hostname === 'enjoydarts.blog') {
      return new Response(`<?xml version="1.0"?><rss version="2.0"><channel><title>Blog</title>
        <item><title>Latest &amp; greatest</title><link>https://enjoydarts.blog/archives/1010</link><pubDate>Mon, 07 Dec 2026 01:00:00 +0000</pubDate></item>
        <item><title>Feed version of the same article</title><link>${blogLinkrovia}/?utm_source=rss</link><pubDate>Fri, 27 Nov 2026 01:00:00 +0000</pubDate></item>
        <item><title>Wrong host</title><link>https://example.com/archives/1011</link><pubDate>Tue, 08 Dec 2026 01:00:00 +0000</pubDate></item>
      </channel></rss>`);
    }
    if (url.hostname === 'zenn.dev') {
      return new Response('Feed temporarily unavailable', { status: 503 });
    }
    return new Response('Malformed JSON');
  });

  const [english, japanese] = await Promise.all([getWriting('en'), getWriting('ja')]);

  assert.equal(fetchFeeds.mock.callCount(), 3);
  for (const posts of [english, japanese]) {
    assert.equal(posts[0].title, 'Latest & greatest');
    assert.equal(posts[0].date, '2026-12-07');
    assert.equal(posts.filter((post) => post.url.startsWith(blogLinkrovia)).length, 1);
    assert.equal(posts.some((post) => post.url.includes('example.com')), false);
    assert.equal(posts.some((post) => post.url === devLinkrovia), true);
    assert.equal(posts.some((post) => post.source === 'Zenn'), true);
    const dates = posts.map((post) => post.date);
    assert.deepEqual(dates, dates.toSorted((a, b) => b.localeCompare(a)));
  }
});
