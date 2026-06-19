# Task: Build and deploy a SNKRS-style anime figure "drop" app

Build a mobile-first, SNKRS-style drop app for limited-edition anime collectible
figures, then push it to GitHub and deploy it to Vercel.

## Stack
- Next.js (App Router, TypeScript) + Tailwind CSS + shadcn/ui
- lucide-react for icons
- No backend required — data is static/local

## Overall aesthetic
- Hype/sneaker-drop commerce culture, applied to collectible anime figures.
- Near-black dark theme: background `oklch(0.06 0 0)`, cards `oklch(0.11 0 0)`,
  single bold red accent `oklch(0.62 0.24 27.5)`, neutral grays. No purple.
- Sharp, small corner radius (`--radius: 0.25rem`). Editorial, full-bleed product
  photography. Bold headline type; monospace tabular figures for prices/timers.
- Max two fonts: Geist Sans (UI/headings), Geist Mono (prices/countdowns).
- Set `<html className="bg-background">`, `colorScheme: dark`, dark `themeColor`,
  and SEO metadata (title "FIGR · Anime Figure Drops" + description).
- Use only semantic design tokens (bg-background, text-foreground, etc.). Define
  the dark palette in `app/globals.css`. Flexbox-first layouts.

## Data layer — `lib/figures.ts`
- A typed array of ~7 figures. Each item:
  `slug, name, series, tagline, image, price, edition (e.g. "Limited 500"),
  scale, height, material, status ("live" | "upcoming" | "sold-out"), dropAt (ISO)`.
- Compute `dropAt` relative to `Date.now()` (e.g. +2 days, -1 hour) so countdowns
  are always live.
- Export `formatPrice(cents|number)` and selector helpers: featured, live,
  upcoming, all, and getBySlug.
- Use ORIGINAL, non-licensed characters with charcoal-black studio product shots:
  crimson-haired sword maiden, white/blue mecha, silver-haired celestial mage,
  shadow ronin, neon pop idol, nine-tailed spirit fox, dragon knight. Generate or
  source royalty-free images; never use copyrighted anime IP.

## Countdown
- `lib/use-countdown.ts`: a `useCountdown(dropAt)` hook using `setInterval`,
  returning `{ days, hours, minutes, seconds, total }`.
- `components/countdown.tsx`: a `<Countdown>` with two variants:
  - full: boxed digit blocks with labels.
  - `compact`: condensed string (`2d 14h`, `04:59`) with a pulsing red dot.
  - When `total <= 0`: show "Available now" (full) / "Live" (compact).

## Screens / routes
1. **Home `/`** — sticky top bar (wordmark "FIGR" + search & profile icons), then:
   - full-bleed **featured hero drop** with overlaid title, tagline, live
     countdown, and CTA button;
   - a horizontally-scrolling **"Live Now"** strip;
   - an **"Upcoming"** reminder list (row layout, compact countdown);
   - a 2-column **"All Drops"** grid.
   Every card links to its detail page, shows a status badge, a compact countdown
   for upcoming items, and a mono price that never clips (use `shrink-0` / truncate).
2. **Figure detail `/figure/[slug]`** — large product image, status badge,
   series/name/tagline, spec cards (scale, height, material, edition), a countdown
   card, and a **sticky bottom action bar** whose CTA adapts to status:
   - live → "Buy now"
   - upcoming → "Notify me" toggling to "Reminder set"
   - sold-out → disabled "Sold out".
   Use `generateStaticParams`; call `notFound()` for unknown slugs.
3. **Bottom tab nav** (Drops / Upcoming / Saved / Account) on all screens, with
   simple working pages for `/upcoming`, `/saved`, `/account`.

## Components
`top-bar`, `bottom-nav`, `hero-drop`, `drop-card`, `status-badge`, `upcoming-row`,
`figure-detail`. Keep `page.tsx` files thin — compose from components. Use
lucide icons at 16/20/24px, proper alt text, semantic HTML and ARIA.

## Quality bar
- Mobile-first; verify nothing overflows on a 390px-wide viewport.
- Run the build and fix all type/lint errors before deploying.

## Deployment
1. `git init` (if needed), commit all work with a clear message.
2. Create a GitHub repo and push (use the `gh` CLI):
   `gh repo create <name> --public --source=. --remote=origin --push`
3. Deploy to Vercel with the Vercel CLI:
   `vercel --yes` for a preview, then `vercel --prod --yes` for production.
4. Report back the GitHub repo URL and the production Vercel URL.