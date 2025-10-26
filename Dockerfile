# syntax=docker/dockerfile:1

# ---- deps (cached) ----
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund

# ---- build ----
FROM node:20-alpine AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Non-standalone build (no output: 'standalone')
RUN npm run build

# ---- runtime ----
FROM node:20-alpine AS runner
WORKDIR /app

# System deps that help Next/sharp on Alpine
RUN apk add --no-cache libc6-compat

# Copy the Next.js build output
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules

# Run as non-root, but make .next writable
RUN addgroup -S nextjs && adduser -S nextjs -G nextjs \
  && mkdir -p /app/.next/cache/images \
  && chown -R nextjs:nextjs /app/.next /app/public

USER nextjs

# Port/env for ECS/ALB
EXPOSE 3000
ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

# Optional container healthcheck (ECS will surface this)
HEALTHCHECK --interval=30s --timeout=5s --retries=5 CMD wget -qO- http://127.0.0.1:3000/ >/dev/null 2>&1 || exit 1

# Start Next.js with non-standalone
CMD ["npx", "next", "start", "-p", "3000"]
    