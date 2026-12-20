import { defineCollection, reference, z } from 'astro:content'
import { glob } from 'astro/loaders'

const link = z.object({ title: z.string(), href: z.string() })
const extras = z.object({
  progress: z.boolean().optional(),
  headingLinks: z.boolean().optional(),
  share: z.boolean().optional(),
  selectionShare: z.boolean().optional(),
  cite: z.boolean().optional(),
  updated: z.iso.date().optional(),
  tags: z.array(z.string()).optional(),
  author: z.string().optional(),
  previous: link.optional(),
  next: link.optional(),
  related: z.array(link).optional(),
  backlinks: z.array(link).optional(),
  sources: z.array(link).optional(),
  revisions: z.array(z.object({ date: z.iso.date(), text: z.string() })).optional(),
  disclosure: z.string().optional(),
})

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: "./src/content/writing" }),
  schema: z.object({
    title:    z.string(),
    subtitle: z.string().optional(),
    description: z.string().optional(),
    date:     z.string(),                          // ISO: "2026-03-14"
    tag:      z.enum(['Essay', 'Blog', 'Story']),
    current:  z.boolean().default(false),
    currentNote: z.string().optional(),
    legacyBlogUrl: z.boolean().default(false),
    draft:    z.boolean().default(false),
    toc:      z.boolean().default(false),
    extras:   extras.optional(),
  }),
})

const software = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: "./src/content/software" }),
  schema: z.object({
    title:       z.string(),
    subtitle:    z.string().optional(),
    date:        z.iso.date().optional(),
    description: z.string(),
    website:     z.string().url().regex(/^https?:\/\//i).optional(),
    relatedWriting: reference('writing').optional(),
    github:      z.string().url().optional(),
    youtube:     z.string().optional(),            // just the video ID, not the full URL
    current:     z.boolean().default(false),
    currentNote: z.string().optional(),
    draft:       z.boolean().default(false),
    toc:         z.boolean().default(false),
    extras:      extras.optional(),
  }),
})

const specimens = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/specimens' }),
  schema: extras.extend({
    title: z.string(), subtitle: z.string().optional(), tag: z.string(), date: z.iso.date(),
    toc: z.boolean().default(false), newsletter: z.boolean().optional(),
  })
})

export const collections = { writing, software, specimens }
