import snapshot from '../../content/writing.json' with { type: 'json' };

declare const process: { env: { WRITING_OFFLINE?: string } };

type Locale = 'en' | 'ja';

const feeds = {
  Blog: { url: 'https://enjoydarts.blog/feed', host: 'enjoydarts.blog', path: '/', lang: 'ja' },
  Zenn: { url: 'https://zenn.dev/enjoydarts/feed', host: 'zenn.dev', path: '/enjoydarts/articles/', lang: 'ja' },
  DEV: { url: 'https://dev.to/api/articles?username=enjoydarts&per_page=6', host: 'dev.to', path: '/enjoydarts/', lang: 'en' },
} as const;

type Source = keyof typeof feeds;

export interface WritingPost {
  title: string;
  url: string;
  date: string;
  source: Source;
  lang: Locale;
  topic?: string;
  description?: string;
}

const fallbackPosts = snapshot as WritingPost[];
const sources = Object.keys(feeds) as Source[];
const postLimit = 6;

function articleUrl(value: string, source: Source): string | undefined {
  const url = URL.parse(value.trim());
  const { host, path } = feeds[source];
  if (url?.protocol !== 'https:' || url.host !== host || url.username || url.password) return;
  if (!url.pathname.startsWith(path) || url.pathname.length <= path.length) return;

  url.pathname = url.pathname.replace(/\/+$/, '');
  url.search = '';
  url.hash = '';
  return url.href;
}

function normalizeArticle(source: Source, title: unknown, url: unknown, date: unknown): WritingPost[] {
  if (typeof title !== 'string' || !title.trim() || typeof url !== 'string' || typeof date !== 'string') return [];

  const link = articleUrl(url, source);
  const timestamp = Date.parse(date);
  if (!link || !Number.isFinite(timestamp)) return [];

  return [{
    source,
    lang: feeds[source].lang,
    title: title.trim(),
    url: link,
    date: new Date(timestamp).toISOString().slice(0, 10),
  }];
}

const xmlEntities: Record<string, string> = { amp: '&', apos: "'", gt: '>', lt: '<', quot: '"' };

function rssText(item: string, tag: string): string {
  const value = item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1].trim() ?? '';
  const cdata = value.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
  if (cdata) return cdata[1];

  return value.replace(/&(amp|apos|gt|lt|quot|#\d+|#x[\da-f]+);/gi, (entity, key: string) => {
    if (!key.startsWith('#')) return xmlEntities[key] ?? entity;

    const hex = key[1].toLowerCase() === 'x';
    const code = Number.parseInt(key.slice(hex ? 2 : 1), hex ? 16 : 10);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
  });
}

async function fetchPosts(source: Source): Promise<WritingPost[]> {
  try {
    const response = await fetch(feeds[source].url, { signal: AbortSignal.timeout(2500) });
    if (!response.ok) return [];

    if (source === 'DEV') {
      const articles: unknown = await response.json();
      if (!Array.isArray(articles)) return [];

      return articles.slice(0, postLimit).flatMap((article: unknown) => {
        if (!article || typeof article !== 'object') return [];
        const { title, url, published_at: date } = article as Record<string, unknown>;
        return normalizeArticle(source, title, url, date);
      });
    }

    // The Blog and Zenn publish RSS 2.0. Read only the fields used by the site.
    const rss = await response.text();
    const items = Array.from(rss.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/g)).slice(0, postLimit);
    return items.flatMap(([, item]) => normalizeArticle(
      source,
      rssText(item, 'title'),
      rssText(item, 'link'),
      rssText(item, 'pubDate'),
    ));
  } catch {
    return [];
  }
}

let livePosts: Promise<WritingPost[]> | undefined;

export async function getWriting(locale: Locale): Promise<WritingPost[]> {
  // Both home pages share the same fetches during the build.
  let refreshed: WritingPost[] = [];
  if (process.env.WRITING_OFFLINE !== '1') {
    livePosts ??= Promise.all(sources.map(fetchPosts)).then((results) => results.flat());
    refreshed = await livePosts;
  }

  const byUrl = new Map([...refreshed, ...fallbackPosts].map((post) => [post.url, post]));
  const byTopic = new Map<string, WritingPost[]>();
  const newest = [...byUrl.values()].sort((a, b) => b.date.localeCompare(a.date) || a.url.localeCompare(b.url));

  for (const post of newest) {
    const topic = post.topic ?? post.url;
    const editions = byTopic.get(topic) ?? [];
    editions.push(post);
    byTopic.set(topic, editions);
  }

  const ranked = [...byTopic.values()].flatMap((editions) =>
    editions.sort((a, b) => Number(b.lang === locale) - Number(a.lang === locale)),
  );
  const representatives = sources
    .map((source) => ranked.find((post) => post.source === source))
    .filter((post) => post !== undefined);
  const selected = new Set(representatives);
  for (const post of ranked) {
    if (selected.size >= postLimit) break;
    selected.add(post);
  }
  return ranked.filter((post) => selected.has(post));
}
