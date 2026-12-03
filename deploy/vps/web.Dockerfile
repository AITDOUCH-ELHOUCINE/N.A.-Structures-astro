# The pages are built when the container starts (and on every publish), because they read Strapi.
FROM node:22-alpine
WORKDIR /app/web
COPY web/package.json web/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY web/ ./
RUN npm run test:inquiry && npm run test:health
COPY deploy/vps/supervisor.mjs /app/supervisor.mjs
ENV HOST=0.0.0.0 PORT=4321 INQUIRY_FALLBACK_PATH=/data/inquiries-fallback.jsonl INQUIRY_UPLOAD_DIR=/data/uploads
RUN mkdir /data && chown node:node /data && chown -R node:node /app
USER node
EXPOSE 4321
CMD ["node", "/app/supervisor.mjs"]
