/**
 * Verifies the publish gate against a Strapi database that has been seeded.
 *   DATABASE_FILENAME=.tmp/test.db npm run seed && DATABASE_FILENAME=.tmp/test.db npm run test:gate
 * Leaves the data as it found it.
 */
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const { createStrapi, compileStrapi } = require('@strapi/strapi');
const app = await createStrapi(await compileStrapi()).load();
app.log.level = 'error';

const docs = app.documents('api::page.page');
const populate = { hero: { populate: '*' } };
const page = await docs.findFirst({ filters: { path: '/floors' }, status: 'draft', populate });
assert.ok(page, 'run `npm run seed` first');
const original = { subhead: page.hero.subhead };
let failures = 0;
const check = async (name, fn) => {
  try { await fn(); console.log(`ok   ${name}`); } catch (e) { failures++; console.error(`FAIL ${name}\n${e.message}`); }
};
const setHero = (subhead) => docs.update({ documentId: page.documentId, data: { hero: { ...stripIds(page.hero), subhead } } });
const stripIds = ({ id, ...h }) => ({ ...h, primaryCta: h.primaryCta && (({ id, ...c }) => c)(h.primaryCta), secondaryCta: h.secondaryCta && (({ id, ...c }) => c)(h.secondaryCta) });

try {
  await check('a clean page publishes', async () => { await docs.publish({ documentId: page.documentId }); });

  await check('a [CONFIRM] marker blocks publishing', async () => {
    await setHero(`${original.subhead} [CONFIRM] AISC status`);
    await assert.rejects(() => docs.publish({ documentId: page.documentId }), /unresolved marker \[CONFIRM\]/);
  });

  await check('a [NEED] marker blocks publishing', async () => {
    await setHero(`${original.subhead} [NEED] photo`);
    await assert.rejects(() => docs.publish({ documentId: page.documentId }), /\[NEED\]/);
  });

  await check('reviewStatus needs_review blocks publishing', async () => {
    await docs.update({ documentId: page.documentId, data: { hero: { ...stripIds(page.hero), subhead: original.subhead }, reviewStatus: 'needs_review', reviewNote: 'client has not cleared the claim' } });
    await assert.rejects(() => docs.publish({ documentId: page.documentId }), /needs_review/);
  });

  await check('fixing the page makes it publishable again', async () => {
    await docs.update({ documentId: page.documentId, data: { reviewStatus: 'ready', reviewNote: null } });
    await docs.publish({ documentId: page.documentId });
  });
} finally {
  await app.destroy();
}
console.log(failures ? `${failures} failure(s)` : 'gate ok');
process.exit(failures ? 1 : 0);
