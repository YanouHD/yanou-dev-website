import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

/**
 * Drafts are visible in `astro dev` only, never in a normal production build.
 * `PUBLIC_SHOW_DRAFTS=1 astro build` builds them too, for a local preview (pages stay noindex).
 */
export const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === '1';

export async function getCaseStudies(lang: Lang): Promise<CollectionEntry<'caseStudies'>[]> {
  const all = await getCollection('caseStudies', ({ data }) => data.lang === lang && (showDrafts || !data.draft));
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getExperiences(lang: Lang): Promise<CollectionEntry<'experiences'>[]> {
  const all = await getCollection('experiences', ({ data }) => data.lang === lang);
  return all.sort((a, b) => b.data.start.localeCompare(a.data.start));
}

export async function getTestimonials(lang: Lang): Promise<CollectionEntry<'testimonials'>[]> {
  const all = await getCollection('testimonials', ({ data }) => data.lang === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getCollaborations(lang: Lang): Promise<CollectionEntry<'collaborations'>[]> {
  const all = await getCollection('collaborations', ({ data }) => data.lang === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}
