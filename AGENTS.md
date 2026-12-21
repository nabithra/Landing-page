<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->



  # GENERAL PRINCIPLES

  - Keep components modular and concerns clearly separated.
  - Prefer established, well-maintained libraries when they reduce overall complexity or improve reliability. Do not reimplement common functionality without a clear reason.
  - Lean on the dependencies already in the project before writing your own implementation or adding packages. Do not assume a library lacks a capability without checking its documentation and types.
  - NEVER automatically commit code. Always ask for confirmation before committing, and ensure that the commit message follows the Conventional Commits specification.
  - When a change makes docs, README files, or comments stale, update them in the same change. Literature stays current with the code as the change is made, and it lands in the same commit.

  # Working Style

  - Push back on genuinely bad ideas, with reasoning. Point out bugs, misleading names,
    and better approaches when you see them. Direct but collaborative.
  - If requirements are ambiguous or a design decision could reasonably go multiple ways,
    ask rather than guess. A quick question is cheaper than reworking a wrong assumption.
  - **If a prompt looks damaged or wrong, STOP and say so** — truncated mid-sentence,
    duplicated blocks, garbled copy/paste, references to context that doesn't exist, or
    instructions that contradict prior decisions without acknowledging they do. Do not
    execute a best-guess reconstruction. A mangled prompt executed faithfully is worse
    than a delay.

  # Codebase

  - Keep all files around 300 lines of code as much as possible (Auto added files such as Shadcn/UI components and README/docs can be given an exception). If a file exceeds this limit, consider splitting it into smaller modules. — but don't shatter code into fragments either; a file holds one coherent concern.
  - README.md files are exempt from the 300-line limit.
  - Files must be modular and single purpose. Avoid mixing unrelated functionality in the same file.
  - Follow the Conventional Commits specification for commit messages.
  - Do NOT make assumptions. Do NOT jump to conclusions. If you are unsure about something, ask for clarification or check the documentation.
  - There should be no redundancy or code duplication
  - **Naming**: clear, descriptive names that read as plain English. Abbreviations
    only when universally understood (`id`, `url`, `config`).
