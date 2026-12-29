# Actionpackd boutique landing page

Single-page site for Actionpackd’s boutique WhatsApp agent. One call to action: **Book the call**. That button opens the Google Calendar booking page.

The page leads with the offer: what the boutique owner gets, what they do, the 24-hour go-live guarantee, and a real countdown to 31 December 2026, 11:59 PM IST. Right under the offer, a large rush headline says to be ready before the January wedding and Pongal rush. After that deadline the countdown leaves the page. Features and benefits follow as two overlapping cards: what the owner gets back, with bold green ticks, beside the quieter list of what the agent does. Then the same call to action. The colors stay Actionpackd’s cream, wine, and teal. The three pain-card headings use a mint marker highlight. The before-and-after section uses the same overlapping cards: the quieter “without” list sits behind, and the wine “with Actionpackd” card sits in front with bold green ticks.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS 4
- Light theme only. Warm cream canvas, Barlow Condensed ExtraBold headings, DM Sans body.

## Scripts

```sh
pnpm install
pnpm dev
pnpm build
pnpm start
pnpm lint
```

`pnpm dev` serves http://localhost:3000.

## Call to action

Every button is **Book the call**. It opens the Google Calendar booking page in a new tab. Set `NEXT_PUBLIC_BOOKING_URL` at build time to use a different booking page; the default is in `src/lib/config.ts`. The book-the-call and final sections also have a small **Prefer WhatsApp? Message us** link, which opens `+91 81900 07072` with a short boutique message. Header links jump to See it work, Collection, Team, and FAQ. Collection opens the sample photo gallery. The footer has no extra links.

## Media

The headline asks the owner to book a call and see the agent. The book-the-call section keeps the questions on the left and a large countdown on the right. The guarantee heading says the boutique bot goes live in 24 hours, or the first month of support is free. The clock starts once catalogue details and required access are shared. There is no published price and no discount. Cost is explained on the call.

## Motion

Wordmark, hero photo, walkthrough video, and poster live in `public/assets/`. The hero uses the 3:4 cinematic film, sized to the right column, muted, and looping, with no player controls and no outer frame. The 24-hour guarantee sits directly under that film. The later demonstration still uses the shorter walkthrough. Sample collection photos live in `public/samples/`. Extra lookbook photos live in `public/kit/` and `public/samples/`. Both videos autoplay muted and loop.
