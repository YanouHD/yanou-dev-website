import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lang = z.enum(['fr', 'en']);
const yearMonth = z.string().regex(/^\d{4}(-\d{2})?$/);

/** Case studies — one MDX file per language: src/content/case-studies/{fr,en}/<key>.mdx */
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    lang,
    key: z.string(), // shared between languages
    segment: z.string(), // localized URL segment
    title: z.string(),
    kicker: z.string(),
    summary: z.string(),
    /** <title> and meta description, when the on-page ones are too short or too long for search results */
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    company: z.string(),
    period: z.string().optional(),
    role: z.string(),
    stack: z.array(z.string()),
    cover: z.enum(['crouzet-hub', 'merge-request', 'dashboard']), // preview visual
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

/** Professional experiences, listed on the home page and the resume. */
const experiences = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiences' }),
  schema: ({ image }) =>
    z.object({
      lang,
      company: z.string(),
      role: z.string(),
      stack: z.string().optional(), // shown small next to the role
      city: z.string(),
      start: yearMonth,
      end: yearMonth.optional(),
      logo: image(),
      summary: z.string(),
    }),
});

/** Testimonials — quoted verbatim (typos fixed on request). Body = quote. */
const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: ({ image }) =>
    z.object({
      lang,
      anchor: z.string(),
      name: z.string(),
      role: z.string(),
      link: z.enum(['at', 'of']),
      company: z.string(),
      photo: image(),
      logo: image(),
      order: z.number(),
    }),
});

/** Collaborations — portfolio only, never on the resume or its PDF. */
const collaborations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/collaborations' }),
  schema: ({ image }) =>
    z.object({
      lang,
      company: z.string(),
      logo: image(),
      mission: z.string(),
      role: z.string(),
      start: yearMonth,
      end: yearMonth,
      testimonial: z.string().optional(), // anchor of the matching testimonial, if any
      order: z.number(),
    }),
});

export const collections = { caseStudies, experiences, testimonials, collaborations };
