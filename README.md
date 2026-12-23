# Actionpackd boutique landing page

Single-page site for Actionpackd’s boutique WhatsApp agent. One call to action: **Message us on WhatsApp**.

The layout follows the boutique editorial design. The copy follows a direct-response structure: name the leak, show the conversation, make a clear offer, and close with a P.S.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS 4
- Light theme only. Warm cream canvas, Lora headings, DM Sans body.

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

Wordmark, hero photo, walkthrough video, and poster live in `public/assets/`. Sample collection photos live in `public/samples/`. The walkthrough is a larger frame that autoplays muted and loops.

## Motion

The hero copy, photo, and sample chat arrive in sequence. Section headings and cards ease in as you scroll. The sample conversation plays out message by message. Motion stays still when the visitor prefers reduced motion.
