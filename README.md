# dialogh.in

Marketing site for Dialogh. Astro 7 + Tailwind 4, static, deployed on Netlify.
The design comes from the old community site (D:\dialogh-landing); the font and mark come from the product.

```sh
bun install
bun run dev      # http://localhost:4321
bun run check    # astro check (needs TypeScript 6, pinned)
bun run build
```

## Where things are
- `src/site.ts`: name, emails, social links, founder details (the About section stays hidden until `founder.name` is set).
- `src/content/home.ts`: home page lists (steps, reviewer points, candidate points, timeline, FAQ). Only claim what the product does today.
- `src/components/`: Hero, Header, Footer, PilotForm, DemoVideo, Carousel, cards.
- `src/layouts/Page.astro`: shared layout for text pages (About, Candidates, Security, Privacy).

## Pilot form
Netlify Forms. Submissions show in Netlify → Forms; set the email notification there.
If you change the fields in `PilotForm.astro`, change `public/__forms.html` too (Netlify detects forms from that file).
In `astro dev` the form only logs to the console.

## Demo video
Drop `dialogh-demo.mp4`, `dialogh-demo.webm`, `poster.webp` and `captions.vtt` into `public/demo/`.
The demo section switches from the placeholder to the video automatically.

## Before launch
- Confirm `hello@` and `security@` mailboxes exist.
- Lawyer review of `/privacy`; add the legal entity.
- Fill in the founder on the About page.
- Badges marked "Coming in the pilot" in `content/home.ts`, `candidates.astro` and `security.astro`: remove each badge once the feature ships.
