import type { APIRoute } from 'astro';
import { posts } from '../lib/posts';
import { site } from '../site';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const GET: APIRoute = async () => {
	const items = (await posts()).map((p) => {
		const url = `${site.url}/blog/${p.id}`;
		return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${esc(p.data.description)}</description></item>`;
	});
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Dialogh blog</title><link>${site.url}/blog</link><description>Notes on hiring people who work with AI.</description>${items.join('')}</channel></rss>`,
		{ headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
	);
};
