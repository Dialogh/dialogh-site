// Notes on this visit, for the page's own "here's what we noted" section.
// They live in this array and nowhere else: no storage, no request.
type Kind = 'read' | 'asked' | 'opened';
type Note = { at: number; kind: Kind; text: string };
const notes: Note[] = [];
const t0 = performance.now();
const secs = () => (performance.now() - t0) / 1000;
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
let near = false;

export function note(kind: Kind, text: string) {
	notes.push({ at: secs(), kind, text });
	if (near) draw();
}
export const arrive = () => note('read', 'You arrived.');

function draw() {
	const end = Math.max(secs(), 1);
	$('[data-track]').replaceChildren(
		...notes.map((n) => {
			const i = document.createElement('i');
			i.className = n.kind;
			i.style.left = `${3 + (n.at / end) * 94}%`;
			return i;
		}),
	);
	// The first note and the latest few; the strip above has them all.
	const shown = notes.length > 7 ? [notes[0], ...notes.slice(-6)] : notes;
	$('[data-log]').replaceChildren(
		...shown.map((n) => {
			const li = document.createElement('li'), t = document.createElement('time');
			t.textContent = mmss(n.at);
			li.append(t, n.text);
			return li;
		}),
	);
}

export function watch() {
	// What you stopped to read: a section in the middle of the screen for two seconds.
	const read = new Map<Element, number>();
	const seen = new IntersectionObserver(
		(es) =>
			es.forEach((e) => {
				clearTimeout(read.get(e.target));
				if (!e.isIntersecting) return;
				read.set(
					e.target,
					window.setTimeout(() => {
						note('read', (e.target as HTMLElement).dataset.read!);
						seen.unobserve(e.target);
					}, 2000),
				);
			}),
		{ rootMargin: '-45% 0px -45% 0px' },
	);
	document.querySelectorAll('[data-read]').forEach((s) => seen.observe(s));

	new IntersectionObserver((es) => {
		near = es[0].isIntersecting;
		if (near) draw();
	}).observe($('[data-visit]'));

	// The pill waits until the opening is over and steps aside for its own targets.
	const pill = $('[data-pill]');
	const hide = new Set<Element>();
	const io = new IntersectionObserver((es) => {
		es.forEach((e) => (e.isIntersecting ? hide.add(e.target) : hide.delete(e.target)));
		pill.classList.toggle('on', hide.size === 0);
	});
	document.querySelectorAll('[data-stage], [data-visit], #pilot, .foot').forEach((s) => io.observe(s));
}

export function clock() {
	const all = document.querySelectorAll('[data-clock]');
	setInterval(() => {
		if (!document.hidden) all.forEach((c) => (c.textContent = mmss(secs())));
	}, 1000);
}
