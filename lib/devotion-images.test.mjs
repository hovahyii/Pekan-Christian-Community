import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
const publisherImage = 'https://www.odbm.org/globalassets/global/images/odbm20261219.jpg';
const fixture = {
  title: 'Devotion image regression',
  image_url: publisherImage,
  author_name: 'Test Author',
  author_link: '',
  bible_in_a_year_url: 'https://example.com/year',
  passage_url: 'https://example.com/passage',
  passage_reference: 'John 15:1–17',
};

const bundle = await build({
  entryPoints: [fileURLToPath(new URL('../app/devotion/page.tsx', import.meta.url))],
  bundle: true,
  write: false,
  platform: 'node',
  format: 'cjs',
  packages: 'external',
  jsx: 'automatic',
  plugins: [{
    name: 'isolate-navigation-shell',
    setup(build) {
      build.onResolve({ filter: /components\/Layout$/ }, () => ({ path: 'layout', namespace: 'test-shell' }));
      build.onLoad({ filter: /.*/, namespace: 'test-shell' }, () => ({
        contents: 'export default function Layout({children}) { return children; }',
      }));
    },
  }],
});
const pageModule = { exports: {} };
// Only execute esbuild output from the local repository; no API or user text enters this code.
new Function('require', 'module', 'exports', bundle.outputFiles[0].text)(require, pageModule, pageModule.exports);

async function renderDevotion(overrides = {}) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: true, json: async () => [{ ...fixture, ...overrides }] });
  try {
    return renderToStaticMarkup(await pageModule.exports.default());
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test('devotion uses the current API image_url directly, without the Next optimizer', async () => {
  const html = await renderDevotion();
  assert.match(html, new RegExp(`src="${publisherImage.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`));
  assert.doesNotMatch(html, /src=""/);
});

test('a long title and its author/date use a content-sized header without absolute positioning', async () => {
  const title = 'A devotional title long enough to wrap across several lines on a small screen';
  const html = await renderDevotion({ title });
  const header = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0];
  assert.ok(header, 'The devotion needs a semantic, content-sized header');
  assert.ok(header.includes(title));
  assert.ok(header.includes('Test Author'));
  assert.ok(header.includes(new Date().toDateString()));
  assert.ok(header.includes('mt-6 flex flex-col gap-2'));
  assert.doesNotMatch(header, /\babsolute\b|\bh-48\b/);
});

test('older API responses retain their shareable image', async () => {
  const legacy = 'https://d626yq9e83zk1.cloudfront.net/devotion.jpg';
  const html = await renderDevotion({ image_url: undefined, shareable_image: legacy });
  assert.ok(html.includes(`src="${legacy}"`));
});

test('missing or unsafe images render an honest fallback and no broken image', async () => {
  for (const value of [undefined, null, '', 'invalid', 'javascript:alert(1)', 'http://example.com/image.jpg', 'https://user:password@example.com/image.jpg']) {
    const html = await renderDevotion({ image_url: value });
    assert.ok(html.includes('The devotional photo is currently unavailable.'));
    assert.doesNotMatch(html, /<img\b/);
  }
});

test('invalid current images fall back to a valid legacy URL', async () => {
  const html = await renderDevotion({ image_url: 42, shareable_image: publisherImage });
  assert.ok(html.includes(`src="${publisherImage}"`));
});

test('absent author links do not request a nonexistent author image or create a placeholder link', async () => {
  const html = await renderDevotion();
  assert.doesNotMatch(html, /default-author\.jpg|href="#"/);
});

test('devotional body has space before Reflect & Pray', async () => {
  const html = await renderDevotion({ content: '<p>Final devotional paragraph.</p>' });
  assert.match(html, /<div class="mb-10[^\"]*"><p>Final devotional paragraph\.<\/p><\/div><div[^>]*>[\s\S]*?Reflect &amp; Pray/);
});

test('image error handler hides a failed image and a different source restores it (isolated hook harness)', async () => {
  const componentBundle = await build({
    entryPoints: [fileURLToPath(new URL('../app/components/DevotionImage.tsx', import.meta.url))],
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
    packages: 'external',
    jsx: 'automatic',
  });
  let initialized = false;
  let state;
  const realReact = require('react');
  // This tests the real component's event handler/state branches, not DOM layout or React reconciliation.
  const hookReact = { ...realReact, useState(initial) {
    if (!initialized) { state = initial; initialized = true; }
    return [state, value => { state = typeof value === 'function' ? value(state) : value; }];
  } };
  const componentModule = { exports: {} };
  // Execute only trusted local esbuild output, never API or user content.
  new Function('require', 'module', 'exports', componentBundle.outputFiles[0].text)(
    id => id === 'react' ? hookReact : require(id), componentModule, componentModule.exports,
  );
  const Component = componentModule.exports.default;
  const props = { src: publisherImage, title: 'Devotion image' };
  const image = Component(props);
  assert.equal(image.props.src, publisherImage);
  image.props.onError({ type: 'error' });
  const fallback = Component(props);
  assert.equal(fallback.type, 'p');
  assert.equal(fallback.props.role, 'status');
  assert.match(fallback.props.children, /photo is currently unavailable/);
  const replacementSource = 'https://www.odbm.org/globalassets/global/images/another.jpg';
  const replacement = Component({ ...props, src: replacementSource });
  assert.equal(replacement.props.src, replacementSource);
  assert.equal(typeof replacement.props.onError, 'function');
});
