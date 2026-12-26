// Run with `bun test`. Discord and Resend are faked; nothing is sent.
import { afterEach, beforeEach, expect, test } from 'bun:test';
import { pilot, waitlist } from '../content/forms';
import { receive } from './leads';

const HOOK = 'https://discord.test/api/webhooks/1/secret-token';
const good = { name: 'Asha', email: 'asha@example.com', company: 'Acme', hires: '1–5' };
const realFetch = globalThis.fetch;
const realError = console.error;
let calls: { url: string; body: any }[] = [];
let logs: string[] = [];
let answers: Record<string, number | Error> = {};

beforeEach(() => {
	calls = [];
	logs = [];
	answers = {};
	process.env.LEADS_WEBHOOK_URL = HOOK;
	process.env.RESEND_API_KEY = 're_test';
	console.error = (...a: unknown[]) => void logs.push(a.join(' '));
	globalThis.fetch = (async (url: string, init: RequestInit) => {
		calls.push({ url, body: JSON.parse(String(init.body)) });
		const a = answers[new URL(url).hostname] ?? 200;
		if (a instanceof Error) throw a;
		return new Response('{}', { status: a });
	}) as unknown as typeof fetch;
});
afterEach(() => {
	globalThis.fetch = realFetch;
	console.error = realError;
});

function post(data: Record<string, string>, json = true) {
	const body = new FormData();
	for (const [k, v] of Object.entries(data)) body.set(k, v);
	return new Request('https://dialogh.test/api', { method: 'POST', body, headers: json ? { accept: 'application/json' } : {} });
}

test('a request goes to Discord once, waits for it to be saved, and pings nobody', async () => {
	const res = await receive(post({ ...good, problem: '@everyone [click](https://bad.test)' }), pilot);
	expect(res.status).toBe(200);
	expect(calls.length).toBe(1);
	expect(calls[0].url).toBe(`${HOOK}?wait=true`);
	expect(calls[0].body.allowed_mentions).toEqual({ parse: [] });
	expect(calls[0].body.embeds[0].fields.at(-1).value).toContain('\\[click\\]\\(');
});

test('when Discord fails the request is emailed', async () => {
	for (const failure of [500, new TypeError('fetch failed')]) {
		calls = [];
		answers = { 'discord.test': failure };
		expect((await receive(post(good), pilot)).status).toBe(200);
		expect(calls.map((c) => new URL(c.url).hostname)).toEqual(['discord.test', 'api.resend.com']);
		expect(calls[1].body.reply_to).toBe('asha@example.com');
	}
});

test('when both fail the visitor is told, and the log has no secret or personal detail', async () => {
	answers = { 'discord.test': 404, 'api.resend.com': 500 };
	expect((await receive(post(good), pilot)).status).toBe(502);
	expect(logs.join()).not.toMatch(/secret-token|asha|Acme/i);
});

test('with nothing set up it fails instead of thanking', async () => {
	process.env.LEADS_WEBHOOK_URL = '';
	process.env.RESEND_API_KEY = '';
	expect((await receive(post(good), pilot)).status).toBe(502);
	expect(calls.length).toBe(0);
});

test('bad answers are refused and bots are dropped', async () => {
	for (const bad of [{ email: 'nope' }, { hires: 'lots' }, { company: '' }, { problem: 'x'.repeat(501) }]) {
		expect((await receive(post({ ...good, ...bad }), pilot)).status).toBe(400);
	}
	expect((await receive(post({ ...good, 'company-website': 'spam' }), pilot)).status).toBe(200);
	expect(calls.length).toBe(0);
});

test('the waitlist works, and without JavaScript it leads to /thanks', async () => {
	const res = await receive(post({ email: 'lee@example.com', role: 'Support' }, false), waitlist);
	expect(res.status).toBe(303);
	expect(res.headers.get('location')).toBe('/thanks');
	expect(calls[0].body.embeds[0].title).toBe('Waitlist');
});
