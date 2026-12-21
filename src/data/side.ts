/**
 * "On the side": bug bounty and conferences.
 * Facts checked against public sources (Apple acknowledgements page,
 * disclosed HackerOne report, LinkedIn article). No vulnerability details.
 */
import type { Lang } from '../i18n/ui';

export interface SideItem {
  kind: string;
  year?: string;
  title: string;
  text: string;
  href: string;
  linkLabel: string;
}

export const links = {
  apple: 'https://support.apple.com/en-us/102774',
  reddit: 'https://hackerone.com/reports/1213765',
  wwdc: 'https://www.linkedin.com/pulse/wwdc-2022-yanis-kerriou/',
};

export const side: Record<Lang, SideItem[]> = {
  fr: [
    {
      kind: 'Bug bounty',
      year: '2026',
      title: 'Remerciements d’Apple',
      text: 'Mon nom figure deux fois dans les remerciements d’Apple pour la sécurité de ses serveurs web : en mai et en juillet 2026.',
      href: links.apple,
      linkLabel: 'Voir la page d’Apple',
    },
    {
      kind: 'Bug bounty',
      year: '2021',
      title: 'Une faille IDOR chez Reddit',
      text: 'Signalée sur HackerOne, corrigée, puis rendue publique.',
      href: links.reddit,
      linkLabel: 'Lire le rapport',
    },
    {
      kind: 'Conférence',
      year: '2022',
      title: 'WWDC 2022 à l’Apple Park',
      text: 'Tiré au sort pour assister à la WWDC en personne, à Cupertino. J’en ai fait un article.',
      href: links.wwdc,
      linkLabel: 'Lire l’article',
    },
  ],
  en: [
    {
      kind: 'Bug bounty',
      year: '2026',
      title: 'Acknowledged by Apple',
      text: 'My name is listed twice in Apple’s web server security acknowledgements: in May and in July 2026.',
      href: links.apple,
      linkLabel: 'See Apple’s page',
    },
    {
      kind: 'Bug bounty',
      year: '2021',
      title: 'An IDOR at Reddit',
      text: 'Reported on HackerOne, fixed, then publicly disclosed.',
      href: links.reddit,
      linkLabel: 'Read the report',
    },
    {
      kind: 'Conference',
      year: '2022',
      title: 'WWDC 2022 at Apple Park',
      text: 'Selected in the lottery to attend WWDC in person, in Cupertino. I wrote an article about it.',
      href: links.wwdc,
      linkLabel: 'Read the article',
    },
  ],
};
