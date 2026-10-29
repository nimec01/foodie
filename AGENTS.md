# AGENTS.md

Foodie: recipe-management monorepo. Nuxt 4 frontend (`apps/nuxt-frontend`) + Hono API (`apps/hono-api`), SQLite via Drizzle ORM. Managed with pnpm workspaces + Turborepo. Use `pnpm`, never npm/yarn/bun (lockfile + `packageManager: pnpm@12.15.0`).

## Stack

- Frontend: Nuxt 4 + Vue 3 + TypeScript, Tailwind CSS v4 (Vite plugin) + daisyUI v5. UI text is German (`lang: de`).
- API: Hono 4 + `@hono/zod-openapi`, built with Vite for Node 24.
- Database: SQLite via Drizzle ORM (`@libsql/client`).
- Lint/format: `@antfu/eslint-config`. `@cspell/spellchecker` is an ESLint **error** (German+English dictionaries): add unknown words to `allowedWords.txt`, never disable the rule.
- Tests: none. Verification is `build` -> `check-types` -> `lint` plus running the servers.

## Commands (from repo root unless noted)

```shell
pnpm install --frozen-lockfile
pnpm build          # turbo run build
pnpm check-types    # turbo run check-types
pnpm lint           # turbo run lint
```

- There is **no root `dev` script**. Start dev servers per app: `cd apps/hono-api && pnpm dev` (port 9999) and `cd apps/nuxt-frontend && NUXT_PUBLIC_API_URL=http://localhost:9999 pnpm dev` (port 3000). The frontend needs the API running.
- CI runs in this exact order and all three must pass: `build` -> `check-types` -> `lint`.
- Styling: 2-space indent, single quotes, semicolons, `1tbs` braces.

## First-time setup and database

- The API needs a database even though it starts without `.env`. Once per clone: `cp apps/hono-api/.env.example apps/hono-api/.env`, then `cd apps/hono-api && pnpm exec drizzle-kit migrate` (creates `database.sqlite`).
- Schema changes live in `apps/hono-api/src/database/schema/`. Run `pnpm exec drizzle-kit generate` then `pnpm exec drizzle-kit migrate` from `apps/hono-api`.
- `DATA_DIRECTORY=./data` holds runtime data and is gitignored.
- Docker builds: `pnpm docker:build:hono-api` and `pnpm docker:build:nuxt-frontend` (need network access).

## Critical: frontend depends on built API types

`apps/nuxt-frontend` imports both a typed RPC client (`hono/client` in `app/composables/use-rpc.ts`) **and** types like `DishVariant` directly from the `@nimec/hono-api` workspace package. The API's `dist/` (including its generated `index.d.ts`, via `unplugin-dts` at Vite build) is **gitignored**, so after a fresh clone or API schema/type changes you must build the API before frontend typecheck/build picks up the new types. `pnpm build` from root handles this ordering via `turbo` (`^build`). The API must be built before `@nimec/hono-api` resolves for the frontend.

## Nuxt frontend quirks

- `check-types` = `nuxt prepare && vue-tsc -b --noEmit`, so `.nuxt` must exist (the `postinstall` runs `nuxt prepare`).
- The ESLint config (`eslint.config.js`) imports `./.nuxt/eslint.config.mjs` (generated). If that file is missing (e.g. after `pnpm install` skipped postinstall), run `pnpm nuxt prepare` in the app.
- Path alias: `~/` -> `app/`. UI text is German.
- Use daisyUI/Tailwind for UI work and follow `.agents/skills/daisyui/SKILL.md`.

## Hono API

- Source alias `#/*` -> `src/*` (see `apps/hono-api/tsconfig.json`); use it for internal imports.
- Routes live in `src/routes/<domain>/<action>.route.ts` plus a `<domain>.router.ts`, built with `@hono/zod-openapi`. Domains: `dish`, `variant` (including `recipe` and `tags`), `serve-event`, `tag`, and `data` (import/export). New endpoints follow that pattern; OpenAPI docs auto-generate at `/reference`.
- `GET /` returns the API index (message and version).
- API build is `vite build` (SSR, Node 24) plus type bundling (`unplugin-dts`) -> `dist/`.

## Releases

- Changesets are used; `apps/*` are in a **fixed** group (both version together, `privatePackages` tagged). Add a changeset for meaningful changes (see existing files in `.changeset/`); tooling/docs-only changes do not need one.
- Base branch is **`master`**, not `main`. Releases run from GitHub Actions on `master` and publish Docker images to `ghcr.io/nimec01/foodie/{api,frontend}`.
- The devcontainer aliases `npx` to `pnpm dlx`; prefer `pnpm exec` or `pnpm dlx` over `npx`.

## Agent setup

- `AGENTS.md` is the single source of truth for every agent. There are no separate Copilot/Claude/Gemini instruction files.
- `.agents/rules/*.md` holds shared working rules; opencode loads them via `opencode.jsonc`.
- `.agents/skills/daisyui/SKILL.md` is the shared daisyUI 5 reference. Read it before writing UI markup or daisyUI/Tailwind classes.
- opencode has the `nuxt`, `github`, and `context7` MCP servers configured in `opencode.jsonc`.
