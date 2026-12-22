/** schema.org structured data (JSON-LD). Only facts already shown on the site. */
import { getImage } from 'astro:assets';
import portrait from '../assets/photos/yanis.png';
import { site } from '../data/site';
import { appStoreProfile } from '../data/projects';
import { routes, type Lang } from '../i18n/ui';

const abs = (path: string) => new URL(path, import.meta.env.SITE).href;
const personId = abs('/#person');

export async function person() {
  const photo = await getImage({ src: portrait, width: 512, height: 512, format: 'jpg' });
  return {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    url: abs('/'),
    image: abs(photo.src),
    jobTitle: 'Web Solutions Architect',
    worksFor: { '@type': 'Organization', name: 'Crouzet' },
    alumniOf: { '@type': 'EducationalOrganization', name: 'SUPINFO' },
    address: { '@type': 'PostalAddress', addressLocality: 'Valence', addressCountry: 'FR' },
    knowsLanguage: ['fr', 'en'],
    sameAs: [site.linkedin, site.x, 'https://hackerone.com/yanouhd', appStoreProfile],
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': abs('/#website'),
    url: abs('/'),
    name: 'yanou.dev',
    alternateName: site.name,
    inLanguage: ['fr', 'en'],
    publisher: { '@id': personId },
  };
}

export async function profilePage(lang: Lang) {
  return [{ '@type': 'ProfilePage', url: abs(routes.about[lang]), inLanguage: lang, mainEntity: { '@id': personId } }, await person()];
}

export async function article(lang: Lang, a: { title: string; description: string; path: string; indexLabel: string }) {
  return [
    {
      '@type': 'Article',
      headline: a.title,
      description: a.description,
      url: abs(a.path),
      image: abs('/og.png'),
      inLanguage: lang,
      author: { '@id': personId },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: site.name, item: abs(routes.home[lang]) },
        { '@type': 'ListItem', position: 2, name: a.indexLabel, item: abs(routes.caseStudies[lang]) },
        { '@type': 'ListItem', position: 3, name: a.title, item: abs(a.path) },
      ],
    },
    await person(),
  ];
}
