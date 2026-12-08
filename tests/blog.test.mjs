import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = path => readFileSync(new URL('../dist' + path + 'index.html', import.meta.url), 'utf8');
const alternates = html => Object.fromEntries([...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) =>
  Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]))
).filter(link => link.hreflang).map(link => [link.hreflang, link.href]));

for (const [language, path] of [
  ['fr-FR', '/fr/blog/integrer-llm-entreprise-donnees/'],
  ['en-US', '/en/blog/what-is-an-ai-native-engineer/'],
]) {
  test('an untranslated post only advertises its published language: ' + language, () => {
    assert.deepEqual(alternates(page(path)), {
      [language]: 'https://nodina.com' + path,
      'x-default': 'https://nodina.com/',
    });
  });
}

test('published translations retain reciprocal language alternates', () => {
  const fr = '/fr/blog/poc-ia-production/';
  const en = '/en/blog/why-ai-pilots-never-reach-production/';
  const expected = { 'fr-FR': 'https://nodina.com' + fr, 'en-US': 'https://nodina.com' + en, 'x-default': 'https://nodina.com/' };
  assert.deepEqual(alternates(page(fr)), expected);
  assert.deepEqual(alternates(page(en)), expected);
});

test('publishing the English agency article adds reciprocal alternates to both versions', () => {
  // Value: protects=newly published counterpart is discoverable from either language; fails_when=either page omits or mispoints the alternate; why_new=the older translation pair does not cover this new publication; seam=none
  const fr = '/fr/blog/choisir-agence-ia/';
  const en = '/en/blog/how-to-evaluate-ai-consulting-firm/';
  const expected = { 'fr-FR': 'https://nodina.com' + fr, 'en-US': 'https://nodina.com' + en, 'x-default': 'https://nodina.com/' };
  assert.deepEqual(alternates(page(fr)), expected);
  assert.deepEqual(alternates(page(en)), expected);
});

test('publishing the English cost article links both AI project cost versions', () => {
  // Value: protects=the English counterpart of the published French cost article is discoverable from either language; fails_when=either page omits or mispoints the alternate; why_new=the French cost article was previously untranslated; seam=none
  const fr = '/fr/blog/prix-projet-ia/';
  const en = '/en/blog/what-drives-ai-project-cost/';
  const expected = { 'fr-FR': 'https://nodina.com' + fr, 'en-US': 'https://nodina.com' + en, 'x-default': 'https://nodina.com/' };
  assert.deepEqual(alternates(page(fr)), expected);
  assert.deepEqual(alternates(page(en)), expected);
});

test('the engineer definition and article FAQ are valid independent schema blocks', () => {
  const html = page('/en/blog/what-is-an-ai-native-engineer/');
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, data]) => JSON.parse(data));
  const term = schemas.find(schema => schema['@type'] === 'DefinedTerm');
  assert.equal(term?.name, 'AI-native engineer');
  assert.ok(html.includes(term.description));
  const graph = schemas.find(schema => schema['@graph'])?.['@graph'];
  assert.equal(graph.find(node => node['@type'] === 'BlogPosting').headline, 'What is an AI-native engineer?');
  const faq = graph.find(node => node['@type'] === 'FAQPage');
  assert.equal(faq.mainEntity.length, 3);
  for (const item of faq.mainEntity) {
    assert.ok(html.includes(item.name));
    assert.ok(html.includes(item.acceptedAnswer.text));
  }
});
