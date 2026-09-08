# AGENTS.md

Foodie: recipe-management monorepo. Nuxt 4 frontend (`apps/nuxt-frontend`) + Hono API (`apps/hono-api`), SQLite via Drizzle ORM. Managed with pnpm workspaces + Turborepo. Use `pnpm`, never npm/yarn/bun (lockfile + `packageManager: pnpm@12.3.4`).

## Commands (all from repo root unless noted)
```bash
pnpm install --frozen-lockfile
pnpm build          # turbo run build
pnpm check-types    # turbo run check-types
pnpm lint           # turbo run lint
```
- There is **no root `dev` script**. Start dev servers per-app: `cd apps/hono-api && pnpm dev` (port 9999), and `cd apps/nuxt-frontend && NUXT_PUBLIC_API_URL=http://localhost:9999 pnpm dev` (port 3000). Frontend needs the API running.
- CI runs in this exact order and all three must pass: `build` → `check-types` → `lint`. There is **no test suite**; these (plus running the servers) are the only verification.
- `@antfu/eslint-config` is used. `@cspell/spellchecker` is an ESLint **error**: German+English dictionaries, unknown words must be added to `allowedWords.txt` (do not disable the rule). Styling: 2-space indent, single quotes, semicolons, `1tbs` braces.

## Critical: frontend depends on built API types
`apps/nuxt-frontend` imports both a typed RPC client (`hono/client` in `app/composables/use-rpc.ts`) **and** types like `DishVariant` directly from the `@nimec/hono-api` workspace package. The API's `dist/` (including its generated `index.d.ts`, via `unplugin-dts` at vite build) is **gitignored**, so after a fresh clone or API schema/type changes you must build the API before frontend typecheck/build picks up the new types. `pnpm build` from root handles this ordering via `turbo` (`^build`). The API must be built before `@nimec/hono-api` resolves for the frontend.

## Nuxt frontend quirks
- `check-types` = `nuxt prepare && vue-tsc -b --noEmit` — `.nuxt` must exist (the `postinstall` runs `nuxt prepare`).
- The eslint config (`eslint.config.js`) imports `./.nuxt/eslint.config.mjs` (generated). If that file is missing (e.g. after `pnpm install` skipping postinstall), run `pnpm nuxt prepare` in the app.
- Path alias: `~/` → `app/`; country/german UI text (German strings in templates, `lang: de`).

## Hono API
- Source alias `#/*` → `src/*` (see `apps/hono-api/tsconfig.json`); use it for internal imports.
- Routes live in `src/routes/<domain>/<action>.route.ts` + a `<domain>.router.ts`, built with `@hono/zod-openapi`. New endpoints follow that pattern; OpenAPI docs auto-generate at `/reference`.
- Env/no `.env` required to start, but DB does. Setup once: `cp apps/hono-api/.env.example apps/hono-api/.env`, then `cd apps/hono-api && npx drizzle-kit migrate` (creates `database.sqlite`).
- Schema changes (in `src/database/schema/`): `npx drizzle-kit generate` then `npx drizzle-kit migrate`.
- API build is `vite build` (SSR, target node24) + type bundling (`unplugin-dts`) → `dist/`.

## Releases
- Changesets are used; `apps/*` are in a **fixed** group (both version together, `privatePackages` tagged). Add a changeset for meaningful changes (see existing files in `.changeset/`).
- Base branch is **`master`**, not `main`. Releases run from GitHub Actions on `master` and publish Docker images to `ghcr.io/nimec01/foodie/{api,frontend}`.
- Devcontainer aliases `npx` → `pnpm dlx`; prefer `pnpm dlx` over `npx`.
