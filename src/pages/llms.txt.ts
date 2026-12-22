import type { APIRoute } from 'astro';
import { getPublicProjects } from '../lib/server/projects';
import { pagePath, site } from '../lib/site';

export const GET: APIRoute = () => {
  const projects = getPublicProjects()
    .map((project) => `- [${project.name}](${site.url + pagePath('en', project.slug)}): ${project.localized.en.description} [日本語](${site.url + pagePath('ja', project.slug)}) [GitHub](${project.repository})`)
    .join('\n');

  const content = `# ${site.name}

> ${site.profileDescription} Projects, open-source software, and technical writing. Available for remote and international collaborations.

## Profile

- [English profile](${site.url + pagePath('en')})
- [日本語プロフィール](${site.url + pagePath('ja')})
- [GitHub](${site.github})

## Projects

${projects}

## Work with me

- [Work with me](${site.url + pagePath('en')}#work-with-me): Independent technical reviews and benchmarks, LLM API evaluation and cost analysis, sponsored technical articles, API and SDK integrations, software engineering consulting, and open-source collaborations. Available for remote and international work. Sponsored work includes disclosure and retains editorial independence.
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
