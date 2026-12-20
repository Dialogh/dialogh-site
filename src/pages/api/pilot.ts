// The pilot form, as a Vercel function: checks the fields and emails the
// request through Resend (https://resend.com). Without JavaScript the form
// posts here and gets sent on to /thanks; with JavaScript it asks for JSON.
//
// Environment (Vercel project settings):
//   RESEND_API_KEY  required; without it every request fails, so nothing is
//                   silently lost (the form shows the email fallback)
//   PILOT_TO        where requests go (default hello@dialogh.in)
//   PILOT_FROM      a sender on a domain verified in Resend
//                   (default "Dialogh site <pilot@dialogh.in>")
import type { APIRoute } from 'astro';
import { site } from '../../site';

export const prerender = false;

const HIRES = ['1–5', '6–20', '21–60', 'More than 60', 'Not sure yet'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const env = (k: string) => (typeof process !== 'undefined' ? process.env[k] : undefined) ?? import.meta.env[k];

function reply(request: Request, ok: boolean, status: number, message?: string) {
	if ((request.headers.get('accept') ?? '').includes('application/json')) {
		return new Response(JSON.stringify(ok ? { ok } : { ok, error: message }), { status, headers: { 'Content-Type': 'application/json' } });
	}
	if (ok) return new Response(null, { status: 303, headers: { Location: '/thanks' } });
	const html = `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Not sent · Dialogh</title>
<p style="font:16px/1.5 system-ui;max-width:32rem;margin:15vh auto;padding:0 1rem">${message ?? 'That didn’t go through.'}
Please go back and try again, or email us at <a href="mailto:${site.email}">${site.email}</a>.</p>`;
	return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const POST: APIRoute = async ({ request }) => {
	let form: FormData;
	try {
		form = await request.formData();
	} catch {
		return reply(request, false, 400, 'The form was empty.');
	}
	const get = (k: string) => String(form.get(k) ?? '').trim();

	// Honeypot: bots fill the hidden field. Pretend it worked.
	if (get('company-website')) return reply(request, true, 200);

	const data = { name: get('name'), email: get('email'), company: get('company'), hires: get('hires') };
	if (!data.name || !data.company || !EMAIL.test(data.email) || !HIRES.includes(data.hires) || Object.values(data).some((v) => v.length > 200)) {
		return reply(request, false, 400, 'Some fields are missing or not valid.');
	}

	const key = env('RESEND_API_KEY');
	if (!key) {
		console.error('pilot form: RESEND_API_KEY is not set');
		return reply(request, false, 503);
	}

	const lines = [`Name: ${data.name}`, `Email: ${data.email}`, `Company: ${data.company}`, `Engineers to hire this year: ${data.hires}`];
	const res = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
		body: JSON.stringify({
			from: env('PILOT_FROM') ?? 'Dialogh site <pilot@dialogh.in>',
			to: [env('PILOT_TO') ?? site.email],
			reply_to: data.email,
			subject: `Pilot request: ${data.company}`,
			text: lines.join('\n'),
			html: `<p>${lines.map(esc).join('<br>')}</p>`,
		}),
	}).catch((e) => {
		console.error('pilot form: Resend unreachable', e);
		return null;
	});
	if (!res?.ok) {
		console.error('pilot form: Resend failed', res?.status, await res?.text().catch(() => ''));
		return reply(request, false, 502);
	}
	return reply(request, true, 200);
};
