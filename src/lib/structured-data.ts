import { locales, pagePath, site, type Locale } from './site.ts';

const homeUrl = site.url + pagePath('en');
export const personId = homeUrl + '#person';
const websiteId = homeUrl + '#website';
const handle = site.handle.slice(1);

export function getProfileStructuredData(locale: Locale, title: string, description: string) {
  const canonical = site.url + pagePath(locale);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: site.name,
        givenName: site.givenName,
        familyName: site.familyName,
        alternateName: handle,
        url: homeUrl,
        jobTitle: site.role,
        description: site.profileDescription,
        image: site.url + site.profileImage,
        sameAs: [site.github, site.x, ...Object.values(site.sources)],
        knowsAbout: site.topics,
        knowsLanguage: ['ja', 'en'],
        mainEntityOfPage: { '@id': homeUrl + '#profilepage' },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: homeUrl,
        name: site.name,
        alternateName: handle,
        publisher: { '@id': personId },
        inLanguage: locales,
      },
      {
        '@type': 'ProfilePage',
        '@id': canonical + '#profilepage',
        url: canonical,
        name: title,
        description,
        dateModified: site.profileModifiedAt,
        inLanguage: locale,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
    ],
  } as const;
}
