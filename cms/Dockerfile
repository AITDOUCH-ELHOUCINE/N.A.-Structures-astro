FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN NODE_ENV=production NODE_OPTIONS=--max-old-space-size=2048 npm run build
RUN mkdir -p .tmp public/uploads
ENV NODE_ENV=production
EXPOSE 1337
CMD ["npm", "run", "start"]
