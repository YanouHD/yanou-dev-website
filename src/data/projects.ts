import type { ImageMetadata } from 'astro';
import tossIt from '../assets/apps/toss-it.png';
import tossItPreview from '../assets/apps/toss-it-preview.jpg';
import janken from '../assets/apps/janken.png';
import jankenPreview from '../assets/apps/janken-preview.jpg';
import airstar from '../assets/apps/airstar.png';
import airstarPreview from '../assets/apps/airstar-preview.jpg';
import kmh from '../assets/apps/1000kmh.png';
import kmhPreview from '../assets/apps/1000kmh-preview.jpg';

export interface Project {
  name: string;
  url: string;
  icon: ImageMetadata;
  preview: ImageMetadata;
}

export const appStoreProfile = 'https://apps.apple.com/us/developer/yanis-kerriou/id1562160950';

export const projects: Project[] = [
  { name: 'Toss it', url: 'https://apps.apple.com/us/app/toss-it/id1562160948', icon: tossIt, preview: tossItPreview },
  { name: 'Janken', url: 'https://apps.apple.com/us/app/janken/id1562490628', icon: janken, preview: jankenPreview },
  { name: 'Airstar', url: 'https://apps.apple.com/us/app/airstar/id1642031895', icon: airstar, preview: airstarPreview },
  { name: '1000 km/h', url: 'https://apps.apple.com/us/app/1000-km-h/id6503222996', icon: kmh, preview: kmhPreview },
];
