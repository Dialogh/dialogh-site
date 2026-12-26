import { getCollection } from 'astro:content';

/** Posts people may see, newest first. Drafts only while developing. */
export async function posts() {
	const all = await getCollection('blog', (p) => import.meta.env.DEV || !p.data.draft);
	return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
