<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

See the design system: [DESIGN.md](DESIGN.md)

## AI Agent Guidance

- **Build / Run:** Use the project scripts. Typical commands (use `pnpm` preferred): `pnpm install`, `pnpm dev` (dev server), `pnpm build` (production build), `pnpm start` (run built app). Run `pnpm lint` before submitting larger changes.
- **Where to edit:** Primary app code lives in the `app/` directory (Next App Router). UI and layout files of interest: `app/layout.tsx`, `app/page.tsx`, `src/app` (if present), `src/` for shared code, and `public/` for assets.
- **Key files:** `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `tailwind` config in `postcss.config.mjs`, and `README.md`. See [DESIGN.md](DESIGN.md) for higher-level decisions.
- **Conventions:** This is a TypeScript Next.js app using TailwindCSS and ESLint. Keep changes idiomatic to the `app/` router and prefer CSS via `globals.css` and Tailwind utility classes.
- **Agent behavior:**
  - Prefer small, scoped changes with a clear intent and tests or manual verification steps.
  - Run `pnpm dev` and validate the page at `http://localhost:3000` when changing UI or routing.
  - Do not modify `node_modules`, lockfiles, or Next.js internals unless explicitly requested.
  - When proposing dependency upgrades, include a short compatibility note and run a production build (`pnpm build`) locally.

## Suggested Agent Customizations

- **Create** a minimal `.github/copilot-instructions.md` linking to this file and `DESIGN.md` so CI agents know build steps and boundaries.
- **Add** a formatting/lint skill (pre-run `pnpm lint` and `pnpm build`) to enforce pre-submit checks.

If you'd like, I can create or update `.github/copilot-instructions.md` next with these points.
