# Actionpackd boutique landing page

Single-page site for Actionpackd’s boutique WhatsApp agent. One call to action: **Message us on WhatsApp**.

The layout uses a stronger direct-response rhythm: condensed headlines, firm section bands, and more product imagery. The colors stay Actionpackd’s cream, wine, and teal. The three pain-card headings use a mint marker highlight. The copy follows a direct-response structure: name the leak, show the conversation, make a clear offer, and close with a P.S.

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

Every button is **Message us on WhatsApp**. It opens `+91 81900 07072` with a short boutique message. Header links jump to See it work, Collection, Team, and FAQ. Collection opens the sample photo gallery. The footer has no extra links.

## Media

Wordmark, hero photo, walkthrough video, and poster live in `public/assets/`. Sample collection photos live in `public/samples/`. Extra lookbook photos live in `public/kit/` and `public/samples/`. The walkthrough is a larger frame that autoplays muted and loops.

## Motion

The hero copy, photo, and sample chat arrive in sequence. A bent question ribbon scrolls under the hero, and slows to a stop on hover. Section headings, cards, and lookbook photos ease in as you scroll. On wider screens, a line draws from setup step 1 to 2, then from 2 to 3. After that first pass, the line follows the scroll. The sample conversation plays out message by message. Motion stays still when the visitor prefers reduced motion.
