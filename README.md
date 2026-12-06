# Orca Pizza

Wood-fired pizza website for Orca Pizza, Galle. Next.js 14 (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## What's in it

- **Preloader**: a full-screen 0–100% counter that wipes away on first load. Entrance animations wait for it (`useSiteReady`).
- **Page transitions**: a dark curtain lifts on every client-side route change (`app/template.tsx` → `PageTransition`).
- **Motion system**:
  - Masked line reveals (`SplitReveal`)
  - Per-letter roll on hover (`RollText`, used in every button and link)
  - Rolling odometer counters (`Odometer`)
  - Scroll-linked hero rotation and parallax
  - A sticky "how it's made" scroll story (`StoryScroll`)
  - A marquee that reacts to scroll speed (`Marquee`)
  - Word-by-word fill on scroll (`WordFill`)
  - A timeline line that draws itself as you scroll (`Timeline`)
- **Basket**: size picker (S/M/L) on every pizza, and a slide-out basket with quantities and a free-delivery progress bar. The basket is saved in `localStorage`. Checkout currently tells the customer to phone the order in; wire it to a payment or ordering provider when ready.
- **Menu page**: category filter with an animated pill. On desktop, a photo follows the cursor over each row.
- **Live opening status**: "Open now" / "Closed" pill, computed in the shop's time zone (`Asia/Colombo`).
- **Day / Night theme**: set before first paint (no flash). It defaults to the visitor's local time and remembers their choice.
- **Accessibility**: skip link, visible focus states, ARIA on dialogs, radios and tabs. Respects `prefers-reduced-motion`, both globally and through `MotionConfig`.
- **Contact form**: posts to `app/api/contact/route.ts`. It currently only logs the message on the server; connect an email provider (Resend, SendGrid, …) before going live.

## Editing content

Everything business-specific lives in [`lib/menu.ts`](lib/menu.ts):

- `pizzas`: menu items and prices. The price is for a medium; small is −$4 and large is +$6 (see `sizes`).
- `shop`: address, phone, email, hours, time zone.
- `FREE_DELIVERY_AT`, `DELIVERY_FEE`.

Photos are Unsplash placeholders (via the `unsplash()` helper). Replace them with your own photography when you can.

## Structure

```
app/            layout, pages (/, /menu, /about, /contact), template (page transition), api/contact
components/     Providers (theme, basket, preloader), Navbar, Footer, CartDrawer, Hero, StatsStrip,
                StoryScroll, PizzaCard, SizePicker, MenuExplorer, Marquee, Provenance, Gallery,
                ClosingCTA, Timeline, WordFill, Odometer, SplitReveal, RollText, Button, …
lib/menu.ts     menu + shop data
```
