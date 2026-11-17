import { test } from 'node:test';
import assert from 'node:assert/strict';
import { preferredLocale, rootRedirect } from '../src/worker/language.mjs';
import worker from '../src/worker/index.mjs';

test('French-preferring browsers get French, everyone else English', () => {
  assert.equal(preferredLocale('fr-FR,fr;q=0.9,en;q=0.8'), 'fr');
  assert.equal(preferredLocale('en-US,en;q=0.9,fr;q=0.8'), 'en');
  assert.equal(preferredLocale('de-DE,de;q=0.9'), 'en');
  assert.equal(preferredLocale(''), 'en');
  assert.equal(preferredLocale('en;q=0.5, fr;q=0.9'), 'fr');
  assert.equal(preferredLocale('fr;q=0'), 'en');
});

test('the root permanently redirects to the preferred locale without caching the language choice', () => {
  const fr = rootRedirect(new Request('https://nodina.com/?utm_source=x', { headers: { 'accept-language': 'fr' } }));
  assert.equal(fr.status, 301);
  assert.equal(fr.headers.get('location'), '/fr/?utm_source=x');
  assert.equal(fr.headers.get('vary'), 'Accept-Language');
  assert.equal(fr.headers.get('cache-control'), 'no-store');
  const en = rootRedirect(new Request('https://nodina.com/', { headers: {} }));
  assert.equal(en.status, 301);
  assert.equal(en.headers.get('location'), '/en/');
  assert.equal(rootRedirect(new Request('https://nodina.com/fr/')), null);
});

test('GET and HEAD preserve language negotiation and tracking parameters on the canonical redirect', () => {
  for (const method of ['GET', 'HEAD']) {
    for (const [language, locale] of [['', 'en'], ['de-DE,de;q=0.9', 'en'], ['en-US,en;q=0.9,fr;q=0.8', 'en'], ['en;q=0.5,fr;q=0.9', 'fr']]) {
      const response = rootRedirect(new Request('https://nodina.com/?utm_source=google&campaign=fr%2Fen', { method, headers: { 'accept-language': language } }));
      assert.equal(response.status, 301);
      assert.equal(response.headers.get('location'), `/${locale}/?utm_source=google&campaign=fr%2Fen`);
      assert.equal(response.headers.get('cache-control'), 'no-store');
      assert.equal(response.headers.get('vary'), 'Accept-Language');
    }
  }
});

test('the Worker serves explicit locale URLs even when the browser prefers the other language', async () => {
  for (const path of ['/fr/', '/en/', '/fr/solutions-ia-sur-mesure/', '/en/custom-ai-solutions/', '/fr/equipes-ai-native/', '/en/ai-native-teams/']) {
    const request = new Request('https://nodina.com' + path, { headers: { 'accept-language': path.startsWith('/fr/') ? 'en-US' : 'fr-FR' } });
    const assetResponse = new Response('localized asset');
    let fetches = 0;
    const response = await worker.fetch(request, { ASSETS: { fetch(received) {
      assert.equal(received, request);
      fetches += 1;
      return assetResponse;
    } } });
    assert.equal(response, assetResponse);
    assert.equal(fetches, 1);
    assert.equal(response.headers.get('location'), null);
  }
});
