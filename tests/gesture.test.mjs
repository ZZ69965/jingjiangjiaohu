import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  clampPan,
  completesSwipe,
  swipePreview,
} from '../src/content/gesture.ts';

test('clamp keeps values inside the requested bounds', () => {
  assert.equal(clamp(-2, 0, 1), 0);
  assert.equal(clamp(2, 0, 1), 1);
  assert.equal(clamp(0.25, 0, 1), 0.25);
});

test('swipe preview never advances past its resting point', () => {
  assert.equal(swipePreview(0, 1000), 0);
  assert.ok(Math.abs(swipePreview(100, 1000) - 0.28) < 1e-9);
  assert.equal(swipePreview(1000, 1000), 0.42);
});

test('swipe completion uses a minimum accessible target', () => {
  assert.equal(completesSwipe(53, 1440), false);
  assert.equal(completesSwipe(119, 1000), false);
  assert.equal(completesSwipe(120, 1000), true);
  assert.equal(completesSwipe(173, 1440), true);
});

test('pan clamping handles cropped and uncropped artwork', () => {
  assert.equal(clampPan(90, 1000, 800, 1.1), 90);
  assert.equal(clampPan(999, 1000, 800, 1.1), 150);
  assert.equal(clampPan(30, 500, 800, 1), 0);
});
