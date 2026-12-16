import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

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
  }),
})

const software = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: "./src/content/software" }),
  schema: z.object({
    title:       z.string(),
    description: z.string(),
    github:      z.string().url().optional(),
    youtube:     z.string().optional(),            // just the video ID, not the full URL
    current:     z.boolean().default(false),
    currentNote: z.string().optional(),
    draft:       z.boolean().default(false),
  }),
})

export const collections = { writing, software }
