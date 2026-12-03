# Astro site (static pages plus /api/inquiry and /api/health). The Strapi CMS in cms/ is not deployed.
FROM node:22-alpine AS build
WORKDIR /app/web
COPY web/package.json web/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY web/ ./
ARG PUBLIC_SITE_URL
ARG NOINDEX=1
ENV PUBLIC_SITE_URL=$PUBLIC_SITE_URL
# validate, unit tests, astro build, media pruning and page budgets
RUN npm run build
# While the site is only for review, ask search engines to stay away.
RUN if [ "$NOINDEX" = "1" ]; then printf 'User-agent: *\nDisallow: /\n' > dist/client/robots.txt; fi
RUN npm prune --omit=dev --no-audit --no-fund

FROM node:22-alpine
WORKDIR /app/web
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321 INQUIRY_FALLBACK_PATH=/data/inquiries-fallback.jsonl INQUIRY_UPLOAD_DIR=/data/uploads
COPY --from=build /app/web/package.json ./
COPY --from=build /app/web/node_modules ./node_modules
COPY --from=build /app/web/dist ./dist
RUN mkdir /data && chown node:node /data
USER node
EXPOSE 4321
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1:4321/api/health || exit 1
CMD ["node", "dist/server/entry.mjs"]
