// The two drawn conversations. They are illustrations, not real sessions:
// the first is close enough to read, both are seen again from far away.
export type Turn =
	| { by: 'person'; say: string }
	| { by: 'ai'; say: string }
	| { by: 'ai'; code: number; seed: number; solid?: boolean }
	| { by: 'hand'; code: number; seed: number }
	| { by: 'check'; say: string; pass?: boolean };

export const asked: Turn[] = [
	{ by: 'person', say: 'Before any code: what breaks if two people book the last slot at once?' },
	{ by: 'ai', say: 'Both bookings go through. Checking and saving are two separate steps.' },
	{ by: 'person', say: 'Write a test for that first.' },
	{ by: 'ai', code: 9, seed: 3 },
	{ by: 'check', say: 'One test fails, as it should' },
	{ by: 'person', say: 'Good. Now fix it in one transaction.' },
	{ by: 'ai', code: 12, seed: 8 },
	{ by: 'check', say: 'It passes', pass: true },
	{ by: 'hand', code: 5, seed: 5 },
	{ by: 'person', say: 'You changed the cancel route too. Why?' },
	{ by: 'ai', say: 'I didn’t need to. I can put it back.' },
	{ by: 'person', say: 'Put it back.' },
	{ by: 'ai', code: 4, seed: 11 },
	{ by: 'person', say: 'What are you assuming about time zones?' },
	{ by: 'ai', say: 'That every clinic shares one. That was a guess.' },
	{ by: 'person', say: 'Store times in UTC.' },
	{ by: 'ai', code: 8, seed: 14 },
	{ by: 'hand', code: 6, seed: 9 },
	{ by: 'check', say: 'All tests pass', pass: true },
];

export const pasted: Turn[] = [
	{ by: 'person', say: 'Do the task.' },
	{ by: 'ai', code: 104, seed: 21, solid: true },
	{ by: 'check', say: 'All tests pass', pass: true },
];

// Line lengths that look like code: steps in, steps out, now and then a gap.
export function lines(count: number, seed: number, solid = false) {
	let s = seed * 7919;
	const rnd = () => ((s = (s * 16807) % 2147483647) % 1000) / 1000;
	let indent = 0;
	return Array.from({ length: count }, () => {
		const r = rnd();
		indent = Math.max(0, Math.min(3, indent + (r > 0.68 ? 1 : r < 0.3 ? -1 : 0)));
		return { indent: indent * 7, width: Math.round((solid ? 52 : 26) + rnd() * ((solid ? 46 : 64) - indent * 7)), gap: rnd() > (solid ? 0.97 : 0.88) };
	});
}
