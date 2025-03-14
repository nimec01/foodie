FROM node:22-alpine AS base

FROM base AS builder

RUN apk add --no-cache gcompat

WORKDIR /app

RUN npm i -g pnpm

COPY package.json pnpm-lock.yaml tsconfig.json drizzle.config.ts ./
COPY src ./src

RUN pnpm install
RUN pnpm build
RUN pnpm prune --prod

FROM base AS runner

WORKDIR /app

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 hono


COPY --from=builder --chown=hono:nodejs /app/node_modules /app/node_modules
COPY --from=builder --chown=hono:nodejs /app/dist /app/dist
COPY --from=builder --chown=hono:nodejs /app/package.json /app/package.json
COPY --chown=hono:nodejs drizzle/migrations /app/drizzle/migrations

RUN mkdir -p db/ && chown -R hono:nodejs db/

USER hono
EXPOSE 3000

ENV NODE_ENV=production
ENV PORT=3000
ENV LOG_LEVEL=info

CMD ["node", "/app/dist/src/index.js"]

