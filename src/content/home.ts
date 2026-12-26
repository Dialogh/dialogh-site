// Home page copy that comes in lists. Headings live in pages/index.astro.
// Rule for every line here: only claim what the product does today (see
// D:\hiring-trial-research\marketing-plan\PLAN.md §4).

// "Judge the work. Not a score." Tabs; pictures are components/mock/*.
export const steps = [
	{
		icon: 'file',
		tab: 'The task',
		sub: 'From the job itself',
		heading: 'Start with the work you need done.',
		body: 'Build something new, or fix existing code. Dialogh drafts the task from your job description and tests it before anyone sees it.',
		points: ['Or bring your own repo', 'Judged by your team, with tests or checks', 'Sized to your time limit'],
	},
	{
		icon: 'sliders',
		tab: 'The rules',
		sub: 'AI on your terms',
		heading: 'AI on your terms.',
		body: 'You pick the agents and models. They run on your own API keys, with a hard budget.',
		points: ['You pay the provider at cost', 'A hard stop per candidate', 'Shown before the clock starts'],
	},
	{
		icon: 'steps',
		tab: 'How they worked',
		sub: 'In plain words',
		heading: 'Read how they worked.',
		body: 'What they read, what they asked the AI, what it changed, and whether they tested it. Open any step to see that moment.',
		points: ['Every prompt and answer', 'Which lines the AI wrote', 'Things worth asking about'],
	},
	{
		icon: 'columns',
		tab: 'Side by side',
		sub: 'Up to four people',
		heading: 'Compare the same facts.',
		body: 'Their notes, results, time and use of AI, next to each other.',
		points: ['In alphabetical order', 'No ranking', 'Your reviewers’ scores included'],
	},
	{
		icon: 'check',
		tab: 'The decision',
		sub: 'People decide',
		heading: 'The evidence is there. A person decides.',
		body: 'Your reviewers score with your guide, beside the work itself. Dialogh gives no score and no ranking.',
		points: ['Automatic checks beside it', 'A decision with its reason', 'Feedback a person sends'],
	},
] as const;

// "Let them use AI." Old way vs Dialogh.
export const compare = [
	{ label: 'AI', old: 'Banned, and you can’t check', ours: 'Allowed, on your rules and keys' },
	{ label: 'What you see', old: 'The code they hand in', ours: 'Every prompt, edit and test run' },
	{ label: 'Who decides', old: 'A score, or a gut feeling', ours: 'Your team, with evidence to point at' },
	{ label: 'The candidate', old: 'Often hears nothing back', ours: 'Gets feedback from a person' },
];

// "Fair to the candidate, too." Three columns.
export const candidateCols = [
	{ kind: 'rules', title: 'Rules first', body: 'The AI policy, the rubric and the time limit, before the clock starts.', shot: 'The candidate’s brief page: time, AI budget, agent and model, then the rules for AI use.' },
	{ kind: 'recorded', title: 'No webcam, no mic', body: 'Only work inside the trial is recorded, and they see the list.', shot: 'The invite page, which says what the trial records and that it doesn’t use the webcam or microphone.' },
	{ kind: 'feedback', title: 'Feedback from a person', body: 'Someone on your team writes it and sends it with the decision.', shot: 'The feedback a candidate received: what went well, what to improve, and how they used AI.' },
] as const;

export const faq = [
	{
		q: 'Is AI allowed in the trial?',
		a: 'Yes. You choose which coding agents and models are allowed, and the candidate sees that policy before starting. Using them well is part of what you assess.',
	},
	{
		q: 'Does Dialogh decide who passes?',
		a: 'No. Dialogh gives no score and no ranking. Your reviewers score against your rubric and record the decision with a reason.',
	},
	{
		q: 'Whose API keys pay for the models?',
		a: 'Yours. Model calls go through Dialogh’s gateway on your own keys, so you pay the provider at cost and a hard budget per candidate stops overruns.',
	},
	{
		q: 'What exactly is recorded?',
		a: 'Activity inside the trial: prompts and answers, edits, terminal commands, test runs, pastes and when the editor loses focus. No webcam or microphone. Live voice calls are not recorded.',
	},
	{
		q: 'What does the task look like?',
		a: 'Either an open goal to build from a starter project, or existing code to fix and extend. Dialogh can draft it from your job description and tests it before any candidate sees it. You can also use your own code.',
	},
	{
		q: 'What does a pilot involve?',
		a: 'A call to understand how you hire today, then running Dialogh on a real hiring round with our help. We’ll agree the scope and any pricing with you before you start.',
	},
];
