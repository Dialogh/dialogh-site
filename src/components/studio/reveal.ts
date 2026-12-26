// Marks questions, answers and the scale as seen, once. Without this script,
// or before it runs on something already on screen, everything is in place.
const io = new IntersectionObserver(
	(es) =>
		es.forEach((e) => {
			if (!e.isIntersecting) return;
			e.target.classList.add('in');
			io.unobserve(e.target);
		}),
	{ rootMargin: '0px 0px -12% 0px' },
);
document.querySelectorAll('[data-ask], [data-open], [data-scale], [data-skill]').forEach((el) => io.observe(el));
