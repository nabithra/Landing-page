# Actionpackd landing page

Public site for [Actionpackd](https://actionpackd.com).

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS 4
- [shadcn/ui](https://ui.shadcn.com) with the `base-nova` preset (Base UI, neutral theme, Geist, Lucide)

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
