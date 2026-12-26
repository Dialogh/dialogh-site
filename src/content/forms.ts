// What each form asks. The forms (components) and the functions that receive
// them (pages/api) both read this, so they can't drift apart.
export const hires = ['1–5', '6–20', '21–60', 'More than 60', 'Not sure yet'] as const;

export const pilot = {
	title: 'Pilot request',
	fields: [
		{ name: 'name', label: 'Name', required: true },
		{ name: 'email', label: 'Email', required: true },
		{ name: 'company', label: 'Company', required: true },
		{ name: 'hires', label: 'Engineers to hire this year', required: true, oneOf: hires },
		{ name: 'problem', label: 'What’s not working today', max: 500 },
	],
};

export const waitlist = {
	title: 'Waitlist',
	fields: [
		{ name: 'email', label: 'Email', required: true },
		{ name: 'role', label: 'Role they hire for', required: true, max: 100 },
		{ name: 'work', label: 'What they’d want to see people do', max: 500 },
	],
};
