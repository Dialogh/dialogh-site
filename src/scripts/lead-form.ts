// Sends a [data-lead] form in the background and shows the thanks in place.
// Without this script the form posts normally and /thanks says the same.
for (const wrap of document.querySelectorAll<HTMLElement>('[data-lead]')) {
	const form = wrap.querySelector('form');
	const done = wrap.querySelector<HTMLElement>('[data-done]');
	const error = wrap.querySelector<HTMLElement>('[data-error]');
	const button = wrap.querySelector<HTMLButtonElement>('button[type=submit]');
	const label = button?.querySelector<HTMLElement>('[data-label]');
	if (!form || !done || !error || !button || !label) continue;
	const idle = label.textContent;

	form.addEventListener('submit', async (ev) => {
		ev.preventDefault();
		button.disabled = true;
		label.textContent = 'Sending…';
		error.classList.add('hidden');
		try {
			const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
			if (!res.ok) throw new Error('not ok');
			form.classList.add('hidden');
			done.classList.remove('hidden');
			done.focus();
		} catch {
			error.classList.remove('hidden');
			button.disabled = false;
			label.textContent = idle;
		}
	});
}
