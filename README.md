# Actionpackd landing page

Public site for [Actionpackd](https://actionpackd.com).

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS 4
- [shadcn/ui](https://ui.shadcn.com) with the `base-nova` preset (Base UI, neutral theme, Lucide)
- Plus Jakarta Sans for UI, Geist Mono for eyebrows, step numbers, and timestamps
- [Motion](https://motion.dev) for short, compositor-friendly entrance, scroll, and hover animations (`motion/react`)
- One light theme. Page canvas `#F8FAFC`, cards `#FFFFFF`, ink `#0F172A`

## Requirements

- Node.js 24 or newer
- pnpm 12.30.1 (`packageManager` in `package.json`)

## Scripts

```sh
pnpm install
pnpm dev
pnpm build
pnpm start
pnpm lint
```

`pnpm dev` serves http://localhost:3000.

## UI

Components are added as source under `src/components/ui`. `Button` is already installed.

```sh
pnpm dlx shadcn@latest add card
pnpm dlx shadcn@latest search @shadcn -q "dialog"
```

Import from `@/components/ui`. Icons come from `lucide-react`. Theme tokens live in `src/app/globals.css`.

## Launch config

`src/lib/config.ts` holds the links the page is waiting on:

- `BOOKING_URL` — scheduling link. While it is `#book`, the offer card shows a TODO note.
- `WHATSAPP_URL` — live WhatsApp agent. Empty keeps the hero button visible and disabled.
- `DEMO_VIDEO_URL` — walkthrough embed. Empty keeps the 16:9 preview slot on the page.

Client proof cards under “Real client results” stay in the layout until real metrics, quotes, and screenshots replace the TODO copy.
