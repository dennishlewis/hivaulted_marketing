// Run with `npm test` (Node 22.18+ loads the .ts module directly).
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEMO_IMAGE_COUNT, GENERIC_IMAGES, INDUSTRIES, INDUSTRY_IMAGES, isUsableImageUrl, pickDemoImages,
} from '../app/demo-images.ts';

const empty = { thumbUrl: '', regularUrl: '', alt: '' };
const search = (n) => ({
  thumbUrl: `https://images.unsplash.com/photo-search-${n}?w=200`,
  regularUrl: `https://images.unsplash.com/photo-search-${n}?w=1080`,
  alt: `search ${n}`,
});

test('every industry in the picker has four curated photos', () => {
  for (const industry of INDUSTRIES) {
    const images = INDUSTRY_IMAGES[industry];
    assert.ok(images, `no curated photos for ${industry}`);
    assert.equal(images.length, DEMO_IMAGE_COUNT, industry);
    for (const image of images) {
      assert.ok(isUsableImageUrl(image.thumbUrl) && isUsableImageUrl(image.regularUrl), industry);
      assert.ok(image.alt, `${industry} photo has no alt text`);
    }
  }
  assert.deepEqual(Object.keys(INDUSTRY_IMAGES).sort(), [...INDUSTRIES].sort());
});

test('a search that returns only empty slots gets the industry photos (29 Dec bug)', () => {
  const images = pickDemoImages('Real Estate Services', [empty, empty, empty, empty]);
  assert.deepEqual(images, INDUSTRY_IMAGES['Real Estate Services']);
});

test('usable search photos come first and gaps are filled in order', () => {
  const images = pickDemoImages('Agriculture & Farming', [search(1), empty, empty, empty]);
  assert.equal(images.length, DEMO_IMAGE_COUNT);
  assert.equal(images[0].regularUrl, search(1).regularUrl);
  assert.deepEqual(images.slice(1), INDUSTRY_IMAGES['Agriculture & Farming'].slice(0, 3));
});

test('four good search photos are kept as they are', () => {
  const four = [search(1), search(2), search(3), search(4)];
  assert.deepEqual(pickDemoImages('Food & Beverage', [...four, search(5)]), four);
});

test('repeats, bad URLs and junk are dropped', () => {
  const images = pickDemoImages('Home Services', [
    search(1), search(1), { thumbUrl: 'javascript:alert(1)', regularUrl: 'javascript:alert(1)' },
    { thumbUrl: search(2).thumbUrl, regularUrl: '' }, null, 'x', 42,
  ]);
  assert.equal(images.length, DEMO_IMAGE_COUNT);
  assert.equal(new Set(images.map((i) => i.regularUrl)).size, DEMO_IMAGE_COUNT);
  assert.equal(images[0].regularUrl, search(1).regularUrl);
  assert.ok(images.every((i) => isUsableImageUrl(i.regularUrl)));
});

test('a missing or non-array response, or an unknown industry, still gives four photos', () => {
  assert.deepEqual(pickDemoImages('Pet Services & Products', undefined), INDUSTRY_IMAGES['Pet Services & Products']);
  assert.deepEqual(pickDemoImages('Something new', { images: 'nope' }), GENERIC_IMAGES);
});

test('isUsableImageUrl accepts web URLs only', () => {
  assert.equal(isUsableImageUrl('https://images.unsplash.com/photo-1?w=1'), true);
  for (const bad of ['', '   ', 'blob:https://www.hivaulted.com/1', 'data:image/png;base64,AA', 'not a url', null, 7]) {
    assert.equal(isUsableImageUrl(bad), false, String(bad));
  }
});
