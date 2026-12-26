# dialogh.in

Marketing site for Dialogh. Astro 7 + Tailwind 4, deployed on Vercel (pushing `master` publishes).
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

## Forms
The pilot and waitlist forms post to `/api/pilot` and `/api/waitlist`. `src/lib/leads.ts` checks them and posts to our private Discord channel, or emails us through Resend if Discord fails. Fields and limits are in `src/content/forms.ts`.
Copy `.env.example` to `.env`, and set the same names in Vercel. `LEADS_WEBHOOK_URL` is a secret: whoever has it can post to the channel.

## Blog
Markdown files in `src/content/blog`. `draft: true` keeps a post off the site; it still shows in `bun run dev`. To publish, remove that line, add `author:` and set the date. The build stops if a published post has no author.

## Sub-processors
`src/content/providers.ts`. Update it, and its date, whenever the app starts or stops using a company.

## Demo video
Drop `dialogh-demo.mp4`, `dialogh-demo.webm`, `poster.webp` and `captions.vtt` into `public/demo/`.
The demo section switches from the placeholder to the video automatically.

## Before launch
- Confirm `hello@` and `security@` mailboxes exist.
- Lawyer review of `/privacy`; add the legal entity.
- Fill in the founder on the About page.
- Badges marked "Not built yet": remove each one once the feature ships.
