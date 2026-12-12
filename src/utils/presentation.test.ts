import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SLIDE_SHAPES_9,
  clampSlide,
  computeCameraOffsetVw,
  computeMagneticSnap,
  computeParallax,
  computeWheelTarget,
  cycleFluidPalette,
  formatSlideCounter,
  interpolateFluidBlobs,
  resolveKeyboardAction,
} from './presentation';

test('clampSlide keeps index within bounds', () => {
  assert.equal(clampSlide(-2, 9), 0);
  assert.equal(clampSlide(4, 9), 4);
  assert.equal(clampSlide(12, 9), 8);
  assert.equal(clampSlide(Number.NaN, 9), 0);
});

test('formatSlideCounter zero-pads active slide and total', () => {
  assert.equal(formatSlideCounter(0, 9), '01 / 09');
  assert.equal(formatSlideCounter(8, 9), '09 / 09');
  assert.equal(formatSlideCounter(99, 9), '09 / 09');
});

test('computeCameraOffsetVw converts slide position to negative vw offset', () => {
  assert.equal(computeCameraOffsetVw(0), 0);
  assert.equal(computeCameraOffsetVw(2.5), -250);
  assert.equal(computeCameraOffsetVw(8), -800);
});

test('computeParallax centers active slide and fades off-screen slides', () => {
  const centered = computeParallax(2, 2, 1.2);
  assert.equal(centered.shiftX, 0);
  assert.equal(centered.opacity, 1);
  assert.equal(centered.active, true);

  const far = computeParallax(5, 1, 1.0);
  assert.equal(far.opacity, 0);
  assert.equal(far.active, false);
});

test('wheel scrubbing and magnetic snap prevent accidental multi-slide jumps', () => {
  const nudged = computeWheelTarget(2, 2, 200, 9);
  assert.ok(nudged > 2 && nudged <= 3.15);
  assert.equal(computeMagneticSnap(2.25, 2, 9), 3);
  assert.equal(computeMagneticSnap(2.08, 2, 9), 2);
});

test('resolveKeyboardAction handles navigation, numbers, shortcuts, and modal blocking', () => {
  assert.deepEqual(resolveKeyboardAction('ArrowRight', false, 9), { type: 'next' });
  assert.deepEqual(resolveKeyboardAction('ArrowLeft', false, 9), { type: 'prev' });
  assert.deepEqual(resolveKeyboardAction('5', false, 9), { type: 'goto', index: 4 });
  assert.deepEqual(resolveKeyboardAction('g', false, 9), { type: 'toggle-overview' });
  assert.deepEqual(resolveKeyboardAction('n', false, 9), { type: 'toggle-notes' });
  assert.deepEqual(resolveKeyboardAction('f', false, 9), { type: 'toggle-fullscreen' });
  assert.deepEqual(resolveKeyboardAction('ArrowRight', true, 9), { type: 'none' });
  assert.deepEqual(resolveKeyboardAction('Escape', true, 9), { type: 'close-modals' });
});

test('interpolateFluidBlobs produces 24 finite floats and responds to mouse & pulse', () => {
  assert.equal(SLIDE_SHAPES_9.length, 9);
  const rest = interpolateFluidBlobs(0, 1.0, 0, 0, 0);
  const moved = interpolateFluidBlobs(0, 1.0, 0.8, 0.5, 0.9);
  assert.equal(rest.length, 24);
  assert.notEqual(rest[0], moved[0]);
  for (let i = 0; i < moved.length; i++) {
    assert.ok(Number.isFinite(moved[i]));
  }
});

test('cycleFluidPalette toggles between herbal-gold and morning-dew', () => {
  assert.equal(cycleFluidPalette('herbal-gold'), 'morning-dew');
  assert.equal(cycleFluidPalette('morning-dew'), 'herbal-gold');
});
