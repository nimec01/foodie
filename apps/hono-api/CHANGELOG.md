# @nimec/hono-api

## 0.0.38

No changes in this release.

## 0.0.37

### Patch Changes

- becef22: Create the database directory on startup so a database in a missing folder can be opened

## 0.0.36

### Patch Changes

- 20d6973: Fix API container permissions by running the bundled Node runtime directly instead of through pnpm

## 0.0.35

### Patch Changes

- bc5b4a5: Resolve Node issues in API

## 0.0.34

### Patch Changes

- 1053b16: Fix docker build under Node v26

## 0.0.33

### Patch Changes

- f584176: Upgrade dependencies

## 0.0.32

### Patch Changes

- ac10678: Add tags to backend API
- a060ec0: Use vite to build API
- 29b16c5: Readd index route and include current version

## 0.0.31

### Patch Changes

- 173b11c: Include whether dish has recipe on dish list route
- 0de2903: Fix misaligned response type in dish list route docs

## 0.0.30

### Patch Changes

- 5d1673d: Fix pnpm lockfile errors in Docker builds

## 0.0.29

### Patch Changes

- 4b21abb: Adda amount of variants to list dishes route
- bbee04d: Suppress MISSING_ENV_FILE error
- f49bd8d: Paginate serve events and remove serve events from details page

## 0.0.28

### Patch Changes

- Update tags in new Docker workflow

## 0.0.27

### Patch Changes

- 4bed3dd: Another try to fix Docker build workflow v2

## 0.0.26

### Patch Changes

- Another try to fix the Docker build workflow

## 0.0.25

### Patch Changes

- Fix Docker build workflow

## 0.0.24

### Patch Changes

- 899654d: Replace custom Docker build workflow with Docker-maintained reusable workflow
- 26b6e33: add /export and /import routes for JSON data transfer

## 0.0.15

### Patch Changes

- 1cb11e8: Add option to not recommend dish variant for serving

## 0.0.14

### Patch Changes

- e9d2b45: add option to sort dishes by name and last served date

## 0.0.13

### Patch Changes

- 6aa9447: revert sourcemap upload changes

## 0.0.12

### Patch Changes

- ae83138: add more metadata to sentry logging

## 0.0.11

### Patch Changes

- 6b3a7c4: bump version

## 0.0.10

### Patch Changes

- 8d5567c: add debug for sentry testing

## 0.0.9

### Patch Changes

- eba8eb1: fix legacy deps with drizzle-zod

## 0.0.8

### Patch Changes

- 517dbec: upgrade dependencies

## 0.0.7

### Patch Changes

- d6b4d89: fix logging messages

## 0.0.6

### Patch Changes

- 41b0efa: add sqlite to docker image
- 19c300f: use pino logger instead of console.log
- b5e7c15: add data and meta directory creation
- 2101355: backup database before migration
- 8f142e6: fix database backup not being awaited

## 0.0.5

### Patch Changes

- 93a36c3: add recipes

## 0.0.4

### Patch Changes

- 35fb172: fix incorrect date to string convertion

## 0.0.3

### Patch Changes

- b5c4611: add sentry error tracking

## 0.0.2

### Patch Changes

- cd57b20: fix scalar openapi doc setup

## 0.0.1

### Patch Changes

- de0ea94: initial release
