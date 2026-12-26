// The companies that handle data for us, for /sub-processors. Checked against
// production's settings (deploy/aws/compose.yml in the app's repo) and each
// company's own pages. When this list changes, change `updated` too.
export const updated = '26 December 2026';

export interface Provider {
	name: string;
	does: string;
	data: string;
	where: string;
	link: { href: string; label: string };
}

export const product: Provider[] = [
	{
		name: 'Amazon Web Services',
		does: 'Runs the app and stores the database, files and backups',
		data: 'Everything Dialogh stores: accounts, tasks, and trial recordings',
		where: 'India (Mumbai)',
		link: { href: 'https://aws.amazon.com/compliance/sub-processors/', label: 'AWS sub-processors' },
	},
	{
		name: 'E2B',
		does: 'Runs each candidate’s workspace',
		data: 'The code and everything done in the workspace, until it’s shut down after the trial',
		where: 'United States',
		link: { href: 'https://e2b.dev/privacy', label: 'E2B privacy policy' },
	},
	{
		name: 'LiveKit',
		does: 'Carries voice calls between a reviewer and a candidate',
		data: 'Call audio, which we don’t record',
		where: 'United States, and servers near the people on the call',
		link: { href: 'https://livekit.com/legal/sub-processors', label: 'LiveKit sub-processors' },
	},
	{
		name: 'Resend',
		does: 'Sends our emails, such as invites and feedback',
		data: 'Names, email addresses and what the emails say',
		where: 'United States',
		link: { href: 'https://resend.com/legal/subprocessors', label: 'Resend sub-processors' },
	},
	{
		name: 'Grafana Cloud',
		does: 'Monitoring, so we know when something breaks',
		data: 'Internal ids, page patterns, times and error types. Never names, code, prompts or answers',
		where: 'India (Mumbai)',
		link: { href: 'https://grafana.com/legal/privacy-policy/', label: 'Grafana privacy policy' },
	},
	{
		name: 'Google',
		does: 'Signs in people who choose “Sign in with Google”',
		data: 'Their name and email address',
		where: 'Worldwide',
		link: { href: 'https://policies.google.com/privacy', label: 'Google privacy policy' },
	},
];

export const website: Provider[] = [
	{
		name: 'Vercel',
		does: 'Hosts dialogh.in and receives its forms',
		data: 'Server logs, such as IP address and browser, and form answers as they pass through',
		where: 'Worldwide',
		link: { href: 'https://vercel.com/legal/dpa', label: 'Vercel data processing terms' },
	},
	{
		name: 'Umami',
		does: 'Counts visits to this website, without cookies',
		data: 'Pages viewed, where you came from, browser, device, language and approximate location',
		where: 'United States or European Union, and servers near you',
		link: { href: 'https://umami.is/subprocessors', label: 'Umami sub-processors' },
	},
	{
		name: 'Discord',
		does: 'Shows us pilot and waitlist requests in a private channel',
		data: 'What you type into the form',
		where: 'United States',
		link: { href: 'https://discord.com/privacy', label: 'Discord privacy policy' },
	},
	{
		name: 'Resend',
		does: 'Emails us the request if Discord can’t be reached',
		data: 'What you type into the form',
		where: 'United States',
		link: { href: 'https://resend.com/legal/subprocessors', label: 'Resend sub-processors' },
	},
	{
		name: 'Spaceship',
		does: 'Forwards email sent to our dialogh.in addresses',
		data: 'Emails you send us',
		where: 'See their policy',
		link: { href: 'https://www.spaceship.com/legal/privacy-policy/', label: 'Spaceship privacy policy' },
	},
];
