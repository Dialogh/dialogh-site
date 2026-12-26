// Sends what people type into the site's forms to us: a post in our private
// leads channel on Discord, or an email through Resend when Discord can't be
// reached. If neither works the visitor is told, so nothing is lost quietly.
//
// Environment (Vercel project settings; .env on your own machine):
//   LEADS_WEBHOOK_URL  the Discord webhook. Whoever has it can post, so it's
//                      never logged, committed or sent to the browser
//   RESEND_API_KEY     optional, the backup
//   PILOT_TO           where backup emails go (default hello@dialogh.in)
//   PILOT_FROM         a sender on a domain verified in Resend
import { site } from '../site';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TIMEOUT = 6000;
// Not import.meta.env: the build would copy the secrets into its output.
const env = (k: string) => process.env[k] || undefined;

export interface Field {
	name: string;
	label: string;
	required?: boolean;
	/** Longest answer we take. Discord's own limit is 1024. */
	max?: number;
	oneOf?: readonly string[];
}
export interface Lead {
	title: string;
	fields: readonly Field[];
}

function reply(request: Request, ok: boolean, status: number, message?: string) {
	if ((request.headers.get('accept') ?? '').includes('application/json')) {
		return new Response(JSON.stringify(ok ? { ok } : { ok, error: message }), { status, headers: { 'Content-Type': 'application/json' } });
	}
	if (ok) return new Response(null, { status: 303, headers: { Location: '/thanks' } });
	const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Not sent · Dialogh</title>
<p style="font:16px/1.5 system-ui;max-width:32rem;margin:15vh auto;padding:0 1rem">${message ?? 'That didn’t go through.'}
Please go back and try again, or email us at <a href="mailto:${site.email}">${site.email}</a>.</p></html>`;
	return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

type Answer = { label: string; value: string };

// Errors are logged by kind only: never the address or what someone typed.
async function send(what: string, url: string, init: RequestInit): Promise<boolean> {
	try {
		const res = await fetch(url, { ...init, method: 'POST', signal: AbortSignal.timeout(TIMEOUT) });
		if (!res.ok) console.error(`leads: ${what} answered ${res.status}`);
		return res.ok;
	} catch (e) {
		console.error(`leads: ${what} unreachable (${e instanceof Error ? e.name : 'error'})`);
		return false;
	}
}

// Typed text is shown as typed: no links behind words, no formatting.
const plain = (s: string) => s.replace(/[\\*_~`|>#[\]()<]/g, '\\$&');

function toDiscord(title: string, answers: Answer[]) {
	const raw = env('LEADS_WEBHOOK_URL');
	if (!raw) {
		console.error('leads: LEADS_WEBHOOK_URL is not set');
		return false;
	}
	let url: URL;
	try {
		url = new URL(raw);
	} catch {
		console.error('leads: LEADS_WEBHOOK_URL is not an address');
		return false;
	}
	// Without wait, Discord reports success even when a message isn't saved.
	url.searchParams.set('wait', 'true');
	return send('Discord', url.href, {
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			allowed_mentions: { parse: [] },
			embeds: [
				{
					title,
					color: 0x312dd1,
					fields: answers.map((a) => ({ name: a.label, value: plain(a.value).slice(0, 1024) })),
					timestamp: new Date().toISOString(),
				},
			],
		}),
	});
}

function toEmail(title: string, answers: Answer[], from: string) {
	const key = env('RESEND_API_KEY');
	if (!key) return false;
	return send('Resend', 'https://api.resend.com/emails', {
		headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
		body: JSON.stringify({
			from: env('PILOT_FROM') ?? 'Dialogh site <pilot@dialogh.in>',
			to: [env('PILOT_TO') ?? site.email],
			reply_to: from,
			subject: title,
			text: answers.map((a) => `${a.label}: ${a.value}`).join('\n'),
		}),
	});
}

export async function receive(request: Request, lead: Lead): Promise<Response> {
	let form: FormData;
	try {
		form = await request.formData();
	} catch {
		return reply(request, false, 400, 'The form was empty.');
	}
	const get = (k: string) => String(form.get(k) ?? '').trim();

	// Honeypot: bots fill the hidden field. Pretend it worked.
	if (get('company-website')) return reply(request, true, 200);

	const email = get('email');
	const bad = lead.fields.some((f) => {
		const v = get(f.name);
		return (f.required && !v) || v.length > (f.max ?? 200) || (v && f.oneOf && !f.oneOf.includes(v));
	});
	if (bad || !EMAIL.test(email)) return reply(request, false, 400, 'Some fields are missing or not valid.');

	const answers = lead.fields.map((f) => ({ label: f.label, value: get(f.name) })).filter((a) => a.value);
	const sent = (await toDiscord(lead.title, answers)) || (await toEmail(lead.title, answers, email));
	return sent ? reply(request, true, 200) : reply(request, false, 502);
}
