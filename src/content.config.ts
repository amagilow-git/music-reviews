import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check post frontmatter using a schema.
	// Album fields are optional so Music History essays don't require a single record.
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Optional music review metadata
			artist: z.string().optional(),
			album: z.string().optional(),
			label: z.string().optional(),
			release_year: z.coerce.number().int().optional(),
			format: z.string().optional(),
			author: z.string().optional(),
			section: z
				.enum(['dating-the-record', 'revisit-or-missed-it', 'music-history'])
				.optional(),
		}),
});

export const collections = { blog };
