import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts. A post is a draft until someone puts their name on it: drafts
// show in `astro dev` and never on the site.
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	schema: z
		.object({
			title: z.string(),
			description: z.string().max(200),
			date: z.coerce.date(),
			updated: z.coerce.date().optional(),
			author: z.string().optional(),
			draft: z.boolean().default(false),
		})
		.refine((p) => p.draft || p.author, 'A published post needs an author.'),
});

export const collections = { blog };
