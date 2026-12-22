export const locales = ['fr', 'en'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'fr';

export function getLang(locale: string | undefined): Lang {
  return locale === 'en' ? 'en' : 'fr';
}

/** Localized route paths. Keys are stable page identifiers. */
export const routes = {
  home: { fr: '/', en: '/en/' },
  about: { fr: '/a-propos/', en: '/en/about/' },
  resume: { fr: '/cv/', en: '/en/resume/' },
  caseStudies: { fr: '/etudes-de-cas/', en: '/en/case-studies/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

export function caseStudyPath(lang: Lang, slug: string): string {
  return `${routes.caseStudies[lang]}${slug}/`;
}

/** Section anchors on the home page, translated. */
export const anchors = {
  work: { fr: 'etudes-de-cas', en: 'case-studies' },
  path: { fr: 'parcours', en: 'experience' },
  projects: { fr: 'projets', en: 'projects' },
  side: { fr: 'a-cote', en: 'on-the-side' },
  testimonials: { fr: 'temoignages', en: 'testimonials' },
  contact: { fr: 'contact', en: 'contact' },
} as const satisfies Record<string, Record<Lang, string>>;

export const ui = {
  fr: {
    'site.title': 'Yanis Kerriou — Web Solutions Architect à Valence',
    'site.description':
      'Yanis Kerriou, Web Solutions Architect chez Crouzet, à Valence. Études de cas, parcours, projets et témoignages.',
    'skip': 'Aller au contenu',
    'nav.label': 'Navigation principale',
    'nav.work': 'Études de cas',
    'nav.about': 'À propos',
    'nav.resume': 'CV',
    'nav.contact': 'Contact',
    'nav.switch': 'English',
    'nav.switch.short': 'EN',
    'hero.role': 'Web Solutions Architect',
    'hero.location': 'Valence, France',
    'hero.intro':
      'Web Solutions Architect chez Crouzet, à Valence. Avant ça : Decathlon, la Banque Nationale du Canada, et quelques jeux iOS sur mon temps libre.',
    'hero.photo.alt': 'Portrait de Yanis Kerriou',
    'hero.now': 'En ce moment',
    'hero.now.since': 'Depuis',
    'hero.cta.contact': 'Me contacter',
    'hero.cta.about': 'À propos de moi',
    'hero.cta.resume': 'Voir le CV',
    'work.title': 'Études de cas',
    'work.lede': 'Contexte, rôle, contraintes, choix et résultat.',
    'work.read': 'Lire l’étude de cas',
    'work.draft': 'Brouillon',
    'work.all': 'Toutes les études de cas',
    'path.title': 'Parcours',
    'path.education': 'Formation',
    'path.collabs.title': 'Collaborations',
    'path.collabs.lede': 'Missions réalisées pour le compte de partenaires.',
    'path.collabs.testimonial': 'Lire le témoignage',
    'path.resume': 'Voir le CV complet',
    'side.title': 'À côté',
    'side.lede': 'Bug bounty et conférences.',
    'projects.title': 'Projets personnels',
    'projects.lede': 'Des jeux iOS développés sur mon temps libre, disponibles sur l’App Store.',
    'projects.store': 'Voir sur l’App Store',
    'projects.profile': 'Tous mes projets sur l’App Store',
    'projects.preview.alt': 'Capture d’écran de {name}',
    'testimonials.title': 'Témoignages',
    'testimonials.lede': 'Ce qu’en disent celles et ceux avec qui j’ai travaillé.',
    'testimonials.at': 'à',
    'testimonials.of': 'de',
    'contact.title': 'Contact',
    'contact.lede': 'Pour un projet, une question ou simplement échanger : écrivez-moi.',
    'footer.coffee': 'M’offrir un café',
    'footer.rights': 'Yanis Kerriou',
    'present': 'aujourd’hui',
    'case.back': 'Retour aux études de cas',
    'case.company': 'Entreprise',
    'case.period': 'Période',
    'case.role': 'Rôle',
    'case.stack': 'Stack',
    'case.toc': 'Sommaire',
    'case.next': 'Étude de cas suivante',
    'case.draft.banner': 'Brouillon : cette page n’est visible qu’en développement et ne sera pas publiée.',
    'case.figure': 'Schéma simplifié',
    'case.why': 'Pourquoi',
    'case.tradeoff': 'Compromis',
    'case.index.seo.title': 'Études de cas : architecture web et IA',
    'case.index.title': 'Études de cas',
    'case.index.lede': 'Trois projets, racontés avec leur contexte, leurs contraintes et les choix qui en découlent.',
    'about.seo.description':
      'Parcours de Yanis Kerriou : de GAC Software à Crouzet, en passant par Montréal et Decathlon. Jeux iOS, bug bounty et conférences.',
    'about.title': 'À propos',
    'about.photo.alt': 'Yanis de dos, en train de pêcher au bord de l’eau, au coucher du soleil',
    'resume.seo.title': 'CV — Web Solutions Architect',
    'resume.seo.description':
      'CV de Yanis Kerriou, Web Solutions Architect à Valence : compétences, expériences chez Crouzet et Decathlon, formation et langues.',
    'resume.title': 'CV',
    'notfound.title': 'Page introuvable',
    'notfound.text': 'Cette page n’existe pas, ou plus.',
    'notfound.home': 'Retour à l’accueil',
  },
  en: {
    'site.title': 'Yanis Kerriou — Web Solutions Architect in Valence',
    'site.description':
      'Yanis Kerriou, Web Solutions Architect at Crouzet in Valence, France. Case studies, experience, projects and testimonials.',
    'skip': 'Skip to content',
    'nav.label': 'Main navigation',
    'nav.work': 'Case studies',
    'nav.about': 'About',
    'nav.resume': 'Resume',
    'nav.contact': 'Contact',
    'nav.switch': 'Français',
    'nav.switch.short': 'FR',
    'hero.role': 'Web Solutions Architect',
    'hero.location': 'Valence, France',
    'hero.intro':
      'Web Solutions Architect at Crouzet, in Valence, France. Before that: Decathlon, National Bank of Canada, and a few iOS games in my spare time.',
    'hero.photo.alt': 'Portrait of Yanis Kerriou',
    'hero.now': 'Right now',
    'hero.now.since': 'Since',
    'hero.cta.contact': 'Get in touch',
    'hero.cta.about': 'About me',
    'hero.cta.resume': 'See the resume',
    'work.title': 'Case studies',
    'work.lede': 'Context, role, constraints, choices and outcome.',
    'work.read': 'Read the case study',
    'work.draft': 'Draft',
    'work.all': 'All case studies',
    'path.title': 'Experience',
    'path.education': 'Education',
    'path.collabs.title': 'Collaborations',
    'path.collabs.lede': 'Engagements carried out on behalf of partners.',
    'path.collabs.testimonial': 'Read the testimonial',
    'path.resume': 'See the full resume',
    'side.title': 'On the side',
    'side.lede': 'Bug bounty and conferences.',
    'projects.title': 'Side projects',
    'projects.lede': 'iOS games built in my spare time, available on the App Store.',
    'projects.store': 'View on the App Store',
    'projects.profile': 'All my projects on the App Store',
    'projects.preview.alt': 'Screenshot of {name}',
    'testimonials.title': 'Testimonials',
    'testimonials.lede': 'What people I’ve worked with say.',
    'testimonials.at': 'at',
    'testimonials.of': 'of',
    'contact.title': 'Contact',
    'contact.lede': 'For a project, a question, or just to talk: write to me.',
    'footer.coffee': 'Buy me a coffee',
    'footer.rights': 'Yanis Kerriou',
    'present': 'present',
    'case.back': 'Back to case studies',
    'case.company': 'Company',
    'case.period': 'Period',
    'case.role': 'Role',
    'case.stack': 'Stack',
    'case.toc': 'Contents',
    'case.next': 'Next case study',
    'case.draft.banner': 'Draft: this page is only visible in development and will not be published.',
    'case.figure': 'Simplified diagram',
    'case.why': 'Why',
    'case.tradeoff': 'Trade-off',
    'case.index.seo.title': 'Case studies: web architecture and AI',
    'case.index.title': 'Case studies',
    'case.index.lede': 'Three projects, told with their context, their constraints and the choices that followed.',
    'about.seo.description':
      'Yanis Kerriou’s path from GAC Software to Crouzet, by way of Montréal and Decathlon. iOS games, bug bounty and conferences.',
    'about.title': 'About',
    'about.photo.alt': 'Yanis seen from behind, fishing by the water at sunset',
    'resume.seo.title': 'Resume — Web Solutions Architect',
    'resume.seo.description':
      'Resume of Yanis Kerriou, Web Solutions Architect in Valence, France: skills, experience at Crouzet and Decathlon, education, languages.',
    'resume.title': 'Resume',
    'notfound.title': 'Page not found',
    'notfound.text': 'This page doesn’t exist, or no longer does.',
    'notfound.home': 'Back to home',
  },
} as const;

export type UIKey = keyof (typeof ui)['fr'];

export function useTranslations(lang: Lang) {
  return function t(key: UIKey, vars?: Record<string, string>): string {
    let s: string = ui[lang][key] ?? ui.fr[key];
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
    return s;
  };
}

const monthsFr = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2023-03" → "mars 2023" / "Mar 2023" */
export function formatMonth(lang: Lang, ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  const months = lang === 'fr' ? monthsFr : monthsEn;
  return m ? `${months[m - 1]} ${y}` : String(y);
}

export function formatPeriod(lang: Lang, start: string, end?: string): string {
  const t = useTranslations(lang);
  return `${formatMonth(lang, start)} – ${end ? formatMonth(lang, end) : t('present')}`;
}
