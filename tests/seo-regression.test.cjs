const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const Module = require('node:module');

function loadTs(filePath, mocks = {}) {
  const compiled = ts.transpileModule(fs.readFileSync(filePath, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = new Module(filePath);
  mod.require = (id) => {
    if (id in mocks) return mocks[id];
    throw new Error(`Unexpected import ${id}`);
  };
  mod._compile(compiled, filePath + '.cjs');
  return mod.exports;
}

test('SearchAction and blanket WebApplication are removed from RootLayout and structured-data', () => {
  const layout = fs.readFileSync('app/layout.tsx', 'utf8');
  const structuredData = fs.readFileSync('lib/structured-data.ts', 'utf8');

  assert.ok(!layout.includes('SearchAction'), 'app/layout.tsx must not emit obsolete SearchAction');
  assert.ok(!layout.includes('search_term_string'), 'app/layout.tsx must not reference search_term_string');
  assert.ok(!layout.includes("'@type': 'WebApplication'"), 'app/layout.tsx must not emit blanket WebApplication on every page');

  assert.ok(!structuredData.includes('SearchAction'), 'lib/structured-data.ts must not emit obsolete SearchAction');
  assert.ok(!structuredData.includes('search_term_string'), 'lib/structured-data.ts must not reference search_term_string');
});

test('ToolDiscovery preserves h1 -> h2 -> h3 heading hierarchy and supports ?q= filter client-side', () => {
  const discovery = fs.readFileSync('components/tools/ToolDiscovery.tsx', 'utf8');
  assert.ok(discovery.includes('<h2 id={`${group.id}-heading`}'), 'ToolDiscovery category headings must be h2');
  assert.ok(discovery.includes('headingAs="h3"'), 'ToolDiscovery ToolCard headings must be h3');
  assert.ok(discovery.includes("params.get('q')"), 'ToolDiscovery must read ?q= client-side');
});

test('public/llms.txt covers all tools and guides and documents current 50 MB / 3840x2160 specs', () => {
  const llms = fs.readFileSync('public/llms.txt', 'utf8');
  const { toolRegistry } = loadTs('config/site.ts', { '@/types': {} });
  const { guides } = loadTs('lib/guides.ts');

  for (const tool of toolRegistry) {
    assert.ok(llms.includes(`https://creovly.com${tool.href}`), `llms.txt missing tool URL: ${tool.href}`);
  }
  for (const guide of guides) {
    assert.ok(llms.includes(`https://creovly.com/guides/${guide.slug}`), `llms.txt missing guide URL: /guides/${guide.slug}`);
  }
  assert.ok(!llms.includes("YouTube's 2 MB limit"), 'llms.txt must not claim 2 MB is YouTube upload limit');
  assert.ok(!llms.includes('2 MB mobile caps'), 'llms.txt must not claim 2 MB mobile caps');
  assert.ok(llms.includes('50 MB'), 'llms.txt must document 50 MB thumbnail limit');
  assert.ok(llms.includes('3840 × 2160'), 'llms.txt must document 3840 × 2160 recommended thumbnail size');
});

test('public/_redirects normalizes trailing slashes with 301 for all tools, guides, and locales', () => {
  const redirects = fs.readFileSync('public/_redirects', 'utf8');
  const { toolRegistry } = loadTs('config/site.ts', { '@/types': {} });
  const { guides } = loadTs('lib/guides.ts');

  for (const tool of toolRegistry) {
    assert.ok(
      redirects.includes(`${tool.href}/ ${tool.href} 301`),
      `public/_redirects missing 301 trailing-slash rule for ${tool.href}`
    );
  }
  for (const guide of guides) {
    assert.ok(
      redirects.includes(`/guides/${guide.slug}/ /guides/${guide.slug} 301`),
      `public/_redirects missing 301 trailing-slash rule for /guides/${guide.slug}`
    );
  }
  for (const loc of ['es', 'ja', 'fr', 'de', 'pt', 'ko', 'it']) {
    assert.ok(
      redirects.includes(`/${loc}/ /${loc} 301`),
      `public/_redirects missing 301 trailing-slash rule for /${loc}`
    );
  }
});

test('built HTML pages have valid non-duplicated JSON-LD, no SearchAction, and single H1', () => {
  if (!fs.existsSync('out')) return;

  const samplePages = [
    'out/index.html',
    'out/es.html',
    'out/tools.html',
    'out/studio.html',
    'out/checklist.html',
    'out/about.html',
    'out/contact.html',
    'out/privacy.html',
    'out/terms.html',
    'out/tools/youtube-thumbnail-size.html',
    'out/tools/youtube-thumbnail-readability-checker.html',
    'out/tools/youtube-thumbnail-variant-maker.html',
    'out/tools/youtube-thumbnail-compressor.html',
    'out/guides/youtube-thumbnail-blueprint.html',
  ];

  for (const file of samplePages) {
    assert.ok(fs.existsSync(file), `Expected built file ${file} to exist`);
    const html = fs.readFileSync(file, 'utf8');

    assert.ok(!html.includes('SearchAction'), `${file} must not contain SearchAction`);
    assert.ok(!html.includes('search_term_string'), `${file} must not contain search_term_string`);

    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    assert.equal(h1Count, 1, `${file} must contain exactly 1 <h1>, found ${h1Count}`);

    const ldMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
    assert.ok(ldMatches.length >= 1, `${file} must contain JSON-LD`);

    const ids = [];
    const types = [];
    for (const m of ldMatches) {
      const parsed = JSON.parse(m[1]);
      const items = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
      for (const item of items) {
        if (item['@id']) ids.push(item['@id']);
        if (item['@type']) types.push(item['@type']);
      }
    }

    // No duplicate @ids on the same page
    assert.equal(new Set(ids).size, ids.length, `${file} has duplicate JSON-LD @id values: ${ids.join(', ')}`);

    // Non-home pages must not carry homepage WebApplication (#app) and must have BreadcrumbList
    const isHome = file === 'out/index.html' || file === 'out/es.html';
    if (!isHome) {
      assert.ok(!ids.includes('https://creovly.com/#app'), `${file} must not carry homepage #app schema`);
      assert.ok(types.includes('BreadcrumbList'), `${file} must include BreadcrumbList JSON-LD`);
    } else {
      assert.ok(types.includes('WebApplication'), `${file} must include WebApplication JSON-LD`);
    }
  }
});
