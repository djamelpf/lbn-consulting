import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string() });

/**
 * One JSON file per locale in src/content/site/ (fr.json, en.json).
 * Edit the copy there — components never hard-code text.
 */
const site = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/site' }),
  schema: z.object({
    meta: z.object({
      title: z.string(),
      description: z.string(),
      ogTitle: z.string(),
      ogSubtitle: z.string(),
      ogTagline: z.string(),
      jobTitle: z.string(),
      keywords: z.array(z.string()),
      areaServed: z.array(z.string()),
    }),
    a11y: z.object({
      skipToContent: z.string(),
      mainNav: z.string(),
      langSwitch: z.string(),
      openMenu: z.string(),
      closeMenu: z.string(),
      externalLink: z.string(),
      portraitAlt: z.string(),
    }),
    nav: z.object({
      items: z.array(z.object({ id: z.string(), label: z.string() })),
      cta: link,
    }),
    hero: z.object({
      eyebrow: z.string(),
      name: z.string(),
      role: z.string(),
      hook: z.string(),
      symptoms: z.array(z.string()).length(4),
      promise: z.string(),
      ctaPrimary: link,
      ctaSecondary: link,
      scrollHint: z.string(),
      meta: z.array(z.object({ label: z.string(), value: z.string() })),
    }),
    about: z.object({
      title: z.string(),
      paragraphs: z.array(z.string()),
      facts: z.array(
        z.object({
          value: z.number(),
          prefix: z.string().optional(),
          suffix: z.string().optional(),
          label: z.string(),
        }),
      ),
    }),
    expertise: z.object({
      title: z.string(),
      intro: z.string(),
      connectorsHint: z.string(),
      items: z.array(
        z.object({
          id: z.string(),
          icon: z.string(),
          title: z.string(),
          description: z.string(),
          tags: z.array(z.string()),
          links: z.array(z.string()),
        }),
      ),
      certifications: z.object({ title: z.string(), items: z.array(z.string()) }),
    }),
    journey: z.object({
      title: z.string(),
      intro: z.string(),
      items: z.array(
        z.object({
          period: z.string(),
          role: z.string(),
          org: z.string(),
          detail: z.string(),
          current: z.boolean().optional(),
        }),
      ),
      trust: z.object({ title: z.string(), names: z.array(z.string()) }),
      community: z.object({
        title: z.string(),
        items: z.array(z.object({ title: z.string(), detail: z.string() })),
      }),
      cta: link,
      ctaMalt: link,
      ctaCv: link.extend({ fileName: z.string() }),
    }),
    berceau: z.object({
      title: z.string(),
      role: z.string(),
      pitch: z.array(z.string()),
      values: z.array(z.object({ title: z.string(), detail: z.string() })),
      cta: link,
      note: z.string(),
    }),
    lbn: z.object({
      title: z.string(),
      text: z.string(),
      activities: z.array(z.object({ title: z.string(), detail: z.string() })),
      legal: link,
      facts: z.array(z.object({ label: z.string(), value: z.string() })),
    }),
    training: z.object({
      title: z.string(),
      intro: z.string(),
      name: z.string(),
      highlight: z.string(),
      text: z.string(),
      facts: z.array(z.object({ label: z.string(), value: z.string() })),
      pointsTitle: z.string(),
      points: z.array(z.string()),
      prices: z.string(),
      cta: link,
      ctaPdf: link.extend({ fileName: z.string() }),
    }),
    contact: z.object({
      title: z.string(),
      text: z.string(),
      cta: link,
      ctaMalt: link,
      ctaCalendly: link,
      aside: z.string(),
    }),
    footer: z.object({
      copyright: z.string(),
      legal: link,
      linkedin: link,
      malt: link,
      calendly: link,
      cv: link,
      madeWith: z.string(),
    }),
    faq: z.object({
      title: z.string(),
      intro: z.string(),
      items: z.array(z.object({ q: z.string(), a: z.string() })),
    }),
    notFound: z.object({ title: z.string(), text: z.string(), back: z.string() }),
  }),
});

const text = z.string();
const priceOption = z.object({ label: text, short: text, price: z.number() });

/**
 * Training page (/formation/), French only: src/content/formation/fr.json.
 * In texts, **bold** and ==highlight== are rendered.
 * sessions.list is written by the n8n workflow before each build (empty = "dates coming soon").
 */
const formation = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/formation' }),
  schema: z.object({
    meta: z.object({ title: text, description: text, courseName: text, courseDescription: text }),
    breadcrumb: z.object({ home: text, current: text }),
    hero: z.object({
      eyebrow: text,
      title: text,
      highlight: text,
      hook: text,
      text: text,
      ctaDates: link,
      ctaPdf: link.extend({ fileName: text }),
      facts: z.array(z.object({ label: text, value: text })),
    }),
    booking: z.object({
      seats: z.number().int().positive(),
      nextLabel: text,
      emptyTitle: text,
      emptyText: text,
      seatsLeft: text,
      lastSeat: text,
      full: text,
      seatsAria: text,
      updated: text,
      confirmNote: text,
      solo: priceOption,
      duo: priceOption,
      priceSuffix: text,
      pending: text,
      payNote: text,
    }),
    audience: z.object({ title: text, paragraphs: z.array(text) }),
    skills: z.object({ title: text, items: z.array(text) }),
    takeaways: z.object({ title: text, items: z.array(text) }),
    examples: z.object({ title: text, intro: text, items: z.array(z.object({ when: text, what: text })) }),
    program: z.object({
      title: text,
      intro: text,
      items: z.array(
        z.object({
          time: text,
          duration: text,
          title: text,
          text: text,
          pause: z.boolean().optional(),
          main: z.boolean().optional(),
        }),
      ),
    }),
    sessions: z.object({
      title: text,
      intro: text,
      emptyTitle: text,
      emptyText: text,
      list: z.array(
        z.object({
          id: text,
          /** ISO 8601 with offset, e.g. 2027-01-21T13:30:00+01:00 */
          start: z.iso.datetime({ offset: true }),
          end: z.iso.datetime({ offset: true }),
          venue: text,
          city: text,
          address: text.optional(),
          postalCode: text.optional(),
          taken: z.number().int().min(0),
          status: z.enum(['ouverte', 'complete', 'annulee']),
          /** Stripe payment links; empty until they exist. */
          soloHref: z.string().default(''),
          duoHref: z.string().default(''),
        }),
      ),
    }),
    prices: z.object({
      items: z.array(
        z.object({
          label: text,
          amount: text,
          suffix: text,
          detail: text,
          highlight: z.boolean().optional(),
          link: link.optional(),
        }),
      ),
      conditions: z.array(text),
    }),
    intra: z.object({
      title: text,
      text: text,
      price: text,
      priceSuffix: text,
      note: text,
      form: z.object({
        /** Form endpoint (n8n webhook); empty = form shown but not active yet. */
        action: z.string(),
        company: text,
        companyPlaceholder: text,
        name: text,
        phone: text,
        email: text,
        people: text,
        dates: text,
        datesPlaceholder: text,
        message: text,
        optional: text,
        submit: text,
        privacy: text,
        pending: text,
        pendingLink: link,
        sent: z.object({ title: text, text: text, back: link }),
      }),
    }),
    trainer: z.object({ title: text, name: text, org: text, bio: text, more: link }),
    faq: z.object({ title: text, items: z.array(z.object({ q: text, a: text })) }),
    cta: z.object({ title: text, primary: link, secondary: link }),
  }),
});

/** Legal notice pages (Markdown), one per locale: src/content/legal/fr.md, en.md */
const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.string(),
    backLabel: z.string(),
  }),
});

export const collections = { site, legal, formation };
