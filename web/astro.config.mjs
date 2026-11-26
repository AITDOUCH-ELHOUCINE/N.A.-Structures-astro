// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// https://astro.build/config
const siteUrl = new URL(process.env.PUBLIC_SITE_URL ?? "https://na-structures.example");

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? "https://na-structures.example",
  // Pages are prerendered; only src/pages/api/* opts out. Swap the adapter for the chosen host.
  adapter: node({ mode: 'standalone' }),
  // Needed behind a proxy: Astro ignores the Host header unless the domain is listed, and then the
  // same-origin check on form posts (CSRF protection) would reject real submissions.
  security: {
    allowedDomains: [
      { hostname: siteUrl.hostname, protocol: siteUrl.protocol.replace(':', '') },
      { hostname: 'localhost', protocol: 'http' },
      { hostname: '127.0.0.1', protocol: 'http' },
    ],
  },
  trailingSlash: "ignore",
});
