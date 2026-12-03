import type { Core } from '@strapi/strapi';
import { registerPublishGate } from './publish-gate';

const PUBLIC_ACTIONS = [
  'api::site-page.site-page.find',
  'api::site-block.site-block.find',
  'api::page.page.find',
  'api::page.page.findOne',
  'api::project.project.find',
  'api::project.project.findOne',
  'api::site-fact.site-fact.find',
];

// Inquiries are written only by the web gateway with an API token (STRAPI_API_TOKEN).
const REVOKED_PUBLIC_ACTIONS = [
  'api::project-inquiry.project-inquiry.create',
  'api::project-inquiry.project-inquiry.find',
  'api::project-inquiry.project-inquiry.findOne',
];

async function enablePublicPermissions(strapi: Core.Strapi) {
  const role = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });

  if (!role) return;

  for (const action of REVOKED_PUBLIC_ACTIONS) {
    await strapi.db.query('plugin::users-permissions.permission').deleteMany({
      where: { action, role: role.id },
    });
  }

  for (const action of PUBLIC_ACTIONS) {
    const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({
      where: { action, role: role.id },
    });

    if (!existing) {
      await strapi.db.query('plugin::users-permissions.permission').create({
        data: { action, role: role.id },
      });
    }
  }
}

/** If DEPLOY_HOOK_URL is set, every publish/unpublish pings the host's build hook so the static site rebuilds. */
async function ensureDeployWebhook(strapi: Core.Strapi) {
  const url = process.env.DEPLOY_HOOK_URL;
  if (!url) return;
  const store: any = strapi.get('webhookStore');
  const data = { name: 'site-rebuild', url, headers: {}, events: ['entry.publish', 'entry.unpublish'], isEnabled: true };
  const existing = (await store.findWebhooks()).find((w: any) => w.name === data.name);
  if (existing) await store.updateWebhook(existing.id, { ...existing, ...data });
  else await store.createWebhook(data);
}

export default {
  register({ strapi }: { strapi: Core.Strapi }) {
    registerPublishGate(strapi);
  },

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await enablePublicPermissions(strapi);
    await ensureDeployWebhook(strapi);
  },
};
