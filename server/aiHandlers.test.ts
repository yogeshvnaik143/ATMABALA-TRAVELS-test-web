import test from 'node:test';
import assert from 'node:assert/strict';
import { dispatchApiRequest, normalizeApiRoute } from './aiHandlers';
import netlifyApiHandler from '../netlify/functions/api';

test('normalizeApiRoute handles both Express /api/* and Netlify /.netlify/functions/api/* paths', () => {
  assert.equal(normalizeApiRoute('/api/health'), '/health');
  assert.equal(normalizeApiRoute('/.netlify/functions/api/health'), '/health');
  assert.equal(normalizeApiRoute('/.netlify/functions/api/ai/search?q=1'), '/ai/search');
  assert.equal(normalizeApiRoute('/api/ai/maps/'), '/ai/maps');
});

test('dispatchApiRequest returns 200 on health check and 400 on missing prompt', async () => {
  const health = await dispatchApiRequest('GET', '/api/health');
  assert.equal(health.status, 200);
  assert.equal(health.body.status, 'ok');

  const badSearch = await dispatchApiRequest('POST', '/api/ai/search', { query: '   ' });
  assert.equal(badSearch.status, 400);

  const missingRoute = await dispatchApiRequest('POST', '/api/unknown-route', {});
  assert.equal(missingRoute.status, 404);
});

test('Netlify Function handler serves GET health, OPTIONS preflight, and validates malformed JSON', async () => {
  const healthRes = await netlifyApiHandler(
    new Request('https://atmabalagokarna.com/.netlify/functions/api/health', { method: 'GET' })
  );
  assert.equal(healthRes.status, 200);
  const healthJson = (await healthRes.json()) as { status: string; brand: string };
  assert.equal(healthJson.status, 'ok');
  assert.equal(healthJson.brand, 'Atmabala Gokarna');

  const preflight = await netlifyApiHandler(
    new Request('https://atmabalagokarna.com/.netlify/functions/api/ai/quick-desk', {
      method: 'OPTIONS',
    })
  );
  assert.equal(preflight.status, 204);

  const badJsonRes = await netlifyApiHandler(
    new Request('https://atmabalagokarna.com/.netlify/functions/api/ai/quick-desk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid-json',
    })
  );
  assert.equal(badJsonRes.status, 400);
});
