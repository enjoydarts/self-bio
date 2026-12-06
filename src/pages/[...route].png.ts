import { OGImageRoute } from 'astro-og-canvas';
import { getPublicProjects } from '../lib/server/projects';
import { copy, site } from '../lib/site';

const projects = Object.fromEntries(getPublicProjects().map((project) => [
  `og/${project.slug}`,
  {
    title: project.name,
    description: `${project.localized.en.description}\n\n${site.name} / minoru.bio`,
    tone: project.tone,
  },
]));

export const { getStaticPaths, GET } = await OGImageRoute({
  param: 'route',
  getSlug: (key) => key,
  pages: {
    og: { title: site.name, description: `${copy.en.role}\n\nminoru.bio`, tone: 'neutral' },
    ...projects,
  },
  getImageOptions: (_, page) => ({
    title: page.title,
    description: page.description,
    fonts: ['./src/assets/inter-semibold.ttf'],
    bgGradient: [page.tone === 'linkrovia' ? [13, 23, 41] : page.tone === 'vistink' ? [41, 50, 43] : [38, 35, 31]],
    border: { color: page.tone === 'linkrovia' ? [45, 212, 191] : page.tone === 'vistink' ? [185, 207, 174] : [239, 143, 112], width: 14 },
    padding: 88,
    font: {
      title: { families: ['Inter'], weight: 'SemiBold', size: 94, color: [251, 248, 241] },
      description: { families: ['Inter'], weight: 'SemiBold', size: 35, color: [223, 219, 211], lineHeight: 1.36 },
    },
  }),
});
