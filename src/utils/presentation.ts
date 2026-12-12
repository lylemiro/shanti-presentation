// Pure presentation navigation, parallax, and Ayurvedic 3D botanical fluid morphing math.
// Decoupled from DOM/React for fast deterministic unit testing.

export type FluidPaletteMode = 'herbal-gold' | 'morning-dew';

export type KeyAction =
  | { type: 'next' }
  | { type: 'prev' }
  | { type: 'goto'; index: number }
  | { type: 'toggle-overview' }
  | { type: 'toggle-fullscreen' }
  | { type: 'toggle-notes' }
  | { type: 'close-modals' }
  | { type: 'none' };

// 9 Context-Driven Ayurvedic 3D Fluid Sculpture Keyframes: 6 sculpted metaballs [x, y, z, radius]
export const SLIDE_SHAPES_9: readonly (readonly [number, number, number, number][])[] = [
  // 0: Slide 1 (Vision & Mission) — Blooming 3D Ayurvedic Lotus Sculpture on right half
  [
    [1.14, 0.08, 0.08, 0.31], // Luminous lotus heart
    [1.14, 0.56, 0.02, 0.23], // Crown petal
    [1.58, 0.34, -0.05, 0.25], // Upper right petal
    [0.72, 0.30, 0.04, 0.24], // Upper left petal
    [1.52, -0.26, 0.04, 0.25], // Lower right petal
    [0.78, -0.28, -0.04, 0.24], // Lower left petal
  ],
  // 1: Slide 2 (Why Begin with Children & Schools) — Protective Cradle Ring / Sprout top-left
  [
    [-1.18 + 0.44, 0.48, 0.02, 0.21],
    [-1.18 + 0.22, 0.48 + 0.38, -0.03, 0.22],
    [-1.18 - 0.22, 0.48 + 0.38, 0.03, 0.22],
    [-1.18 - 0.44, 0.48, -0.02, 0.22],
    [-1.18 - 0.22, 0.48 - 0.38, 0.03, 0.21],
    [-1.18 + 0.22, 0.48 - 0.38, -0.03, 0.21],
  ],
  // 2: Slide 3 (Five Foundations) — 5-Pillar Pancha-Foundation Constellation top-left
  [
    [-1.42, 0.58, 0.06, 0.24], // Central balance core
    [-1.42, 0.94, 0.02, 0.19], // Ahara
    [-1.06, 0.72, -0.03, 0.19], // Nidra
    [-1.18, 0.32, 0.04, 0.19], // Brahmacharya
    [-1.66, 0.34, -0.04, 0.19], // Dinacharya
    [-1.76, 0.74, 0.03, 0.19], // Swastha
  ],
  // 3: Slide 4 (Healthy Habits) — Rising Sunrise Prana Arc in top-right
  [
    [0.92, 0.22, 0.06, 0.22],
    [1.16, 0.48, 0.02, 0.26],
    [1.46, 0.66, -0.04, 0.28],
    [1.70, 0.40, 0.05, 0.24],
    [1.36, 0.24, -0.03, 0.22],
    [1.62, 0.80, 0.03, 0.20],
  ],
  // 4: Slide 5 (Healthy Nutrition) — Golden Nectar & Herbal Droplet Cascade on right
  [
    [1.24, 0.54, 0.04, 0.23],
    [1.14, 0.12, 0.08, 0.30],
    [1.46, -0.14, -0.05, 0.29],
    [1.18, -0.48, 0.06, 0.26],
    [0.74, -0.34, 0.08, 0.18], // Detached pure nectar droplet
    [1.60, -0.54, -0.04, 0.24],
  ],
  // 5: Slide 6 (Parents & Teachers) — Intertwined Dual-Stream Harmony Loop bottom-right
  [
    [1.16 + 0.42, -0.54, 0.04, 0.21],
    [1.16 + 0.18, -0.22, -0.04, 0.21],
    [1.16 - 0.20, -0.24, 0.05, 0.21],
    [1.16 - 0.42, -0.58, -0.03, 0.21],
    [1.16 - 0.16, -0.88, 0.04, 0.22],
    [1.16 + 0.24, -0.86, -0.03, 0.22],
  ],
  // 6: Slide 7 (Emotional Wellbeing & Yoga) — Calm Pranayama Breath Mandala on right
  [
    [1.28, -0.10, 0.08, 0.25], // Calm breath center
    [1.28, 0.36, -0.02, 0.21],
    [1.66, 0.06, 0.04, 0.21],
    [1.52, -0.46, -0.04, 0.21],
    [1.04, -0.46, 0.04, 0.21],
    [0.90, 0.06, -0.02, 0.21],
  ],
  // 7: Slide 8 (School-to-Village Programme) — Radiating Grassroots Ripple Cluster top-left
  [
    [-1.40, 0.56, 0.06, 0.31], // School hub
    [-1.04, 0.72, 0.04, 0.22], // Adjacent village 1
    [-1.08, 0.28, -0.04, 0.21], // Adjacent village 2
    [-1.56, 0.20, 0.05, 0.24], // Kitchen garden
    [-1.70, 0.74, -0.05, 0.26], // Clean water
    [-1.32, 0.90, 0.04, 0.21], // Volunteers
  ],
  // 8: Slide 9 (Working Together for a Healthier Nation) — Grand Rising Unity Wave on left
  [
    [-1.48, 0.64, 0.02, 0.35],
    [-1.18, 0.26, 0.06, 0.31],
    [-1.50, -0.08, -0.05, 0.35],
    [-1.20, -0.46, 0.05, 0.30],
    [-1.54, -0.74, 0.02, 0.34],
    [-1.02, 0.58, -0.04, 0.24],
  ],
];

export function clampSlide(value: number, totalSlides: number): number {
  const maxIndex = Math.max(0, totalSlides - 1);
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(maxIndex, value));
}

export function formatSlideCounter(activeIndex: number, totalSlides: number): string {
  const safeTotal = Math.max(1, totalSlides);
  const safeIndex = Math.round(clampSlide(activeIndex, safeTotal));
  return `${String(safeIndex + 1).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}

export function computeCameraOffsetVw(currentPos: number): number {
  return Number((-currentPos * 100).toFixed(3));
}

export function computeParallax(
  slideIndex: number,
  currentPos: number,
  depth: number
): { shiftX: number; opacity: number; active: boolean } {
  const rel = slideIndex - currentPos;
  if (Math.abs(rel) >= 1.5) {
    return { shiftX: rel > 0 ? 220 : -220, opacity: 0, active: false };
  }
  const shiftX = Number((rel * depth * 165).toFixed(1));
  const opacity = Number(Math.max(0, Math.min(1, 1 - Math.abs(rel) * 0.85)).toFixed(3));
  return { shiftX, opacity, active: true };
}

export function computeWheelTarget(
  currentTarget: number,
  wheelAnchor: number,
  rawDelta: number,
  totalSlides: number
): number {
  const step = Math.max(-0.32, Math.min(0.32, rawDelta * 0.0022));
  const bounded = Math.max(wheelAnchor - 1.15, Math.min(wheelAnchor + 1.15, currentTarget + step));
  return clampSlide(bounded, totalSlides);
}

export function computeMagneticSnap(
  targetPos: number,
  wheelAnchor: number,
  totalSlides: number
): number {
  const diff = targetPos - wheelAnchor;
  if (Math.abs(diff) > 0.16) {
    return clampSlide(wheelAnchor + Math.sign(diff), totalSlides);
  }
  return clampSlide(Math.round(targetPos), totalSlides);
}

export function resolveKeyboardAction(
  key: string,
  modalOpen: boolean,
  totalSlides: number
): KeyAction {
  if (key === 'Escape') {
    return { type: 'close-modals' };
  }
  if (modalOpen) {
    return { type: 'none' };
  }

  if (key === 'ArrowRight' || key === 'ArrowDown' || key === 'PageDown' || key === ' ') {
    return { type: 'next' };
  }
  if (key === 'ArrowLeft' || key === 'ArrowUp' || key === 'PageUp') {
    return { type: 'prev' };
  }
  if (key === 'Home') {
    return { type: 'goto', index: 0 };
  }
  if (key === 'End') {
    return { type: 'goto', index: Math.max(0, totalSlides - 1) };
  }
  if (key === 'g' || key === 'G') {
    return { type: 'toggle-overview' };
  }
  if (key === 'f' || key === 'F') {
    return { type: 'toggle-fullscreen' };
  }
  if (key === 'n' || key === 'N') {
    return { type: 'toggle-notes' };
  }
  if (/^[1-9]$/.test(key)) {
    const idx = parseInt(key, 10) - 1;
    if (idx < totalSlides) {
      return { type: 'goto', index: idx };
    }
  }
  return { type: 'none' };
}

export function interpolateFluidBlobs(
  progress: number,
  time: number,
  mouseX: number,
  mouseY: number,
  pulse = 0,
  shapes = SLIDE_SHAPES_9
): Float32Array {
  const maxIdx = Math.max(0, shapes.length - 1);
  const clamped = Math.max(0, Math.min(maxIdx, progress));
  const idxA = Math.floor(clamped);
  const idxB = Math.min(maxIdx, idxA + 1);
  const tRaw = clamped - idxA;
  const t = tRaw * tRaw * (3 - 2 * tRaw);

  const out = new Float32Array(24);
  const shapeA = shapes[idxA];
  const shapeB = shapes[idxB];

  // Calm Ayurvedic pranayama breath rhythm (gentle 4-second inhale/exhale cycle)
  const breathCycle = Math.sin(time * 1.15) * 0.032;
  const cursorSceneX = mouseX * 1.55;
  const cursorSceneY = mouseY * 0.95;

  // Compute centroid so petals/droplets breathe radially outward & inward smoothly
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < 6; i++) {
    cx += shapeA[i][0] + (shapeB[i][0] - shapeA[i][0]) * t;
    cy += shapeA[i][1] + (shapeB[i][1] - shapeA[i][1]) * t;
  }
  cx /= 6;
  cy /= 6;

  for (let i = 0; i < 6; i++) {
    const a = shapeA[i];
    const b = shapeB[i];
    const phase = time * 0.9 + i * 1.25;

    const baseX = a[0] + (b[0] - a[0]) * t;
    const baseY = a[1] + (b[1] - a[1]) * t;
    const baseZ = a[2] + (b[2] - a[2]) * t;
    const baseR = a[3] + (b[3] - a[3]) * t;

    // Radial breathing expansion from sculpture centroid (like a blooming lotus / calm breath)
    const radialX = (baseX - cx) * (1 + breathCycle * 2.4);
    const radialY = (baseY - cy) * (1 + breathCycle * 2.4);

    // Interactive magnetic attraction toward mouse cursor
    const dx = cursorSceneX - (cx + radialX);
    const dy = cursorSceneY - (cy + radialY);
    const distSq = dx * dx + dy * dy + 0.34;
    const pull = 0.16 / distSq;

    const orbitX = Math.sin(phase) * 0.03 + mouseX * 0.055 * ((i % 3) * 0.35 + 0.4) + dx * pull;
    const orbitY = Math.cos(phase * 0.85) * 0.03 + mouseY * 0.055 * ((i % 2) * 0.45 + 0.4) + dy * pull;
    const orbitZ = Math.sin(phase * 0.7 + 1.0) * 0.038 + pulse * 0.085 * Math.sin(i * 1.7 + time * 5.2);
    const pulseR = pulse * 0.048 * Math.cos(i * 1.15 + time * 4.8);

    out[i * 4 + 0] = cx + radialX + orbitX;
    out[i * 4 + 1] = cy + radialY + orbitY;
    out[i * 4 + 2] = baseZ + orbitZ;
    out[i * 4 + 3] = Math.max(0.08, baseR + breathCycle * 0.35 + Math.sin(phase * 1.15) * 0.011 + pulseR);
  }

  return out;
}

export function cycleFluidPalette(current: FluidPaletteMode): FluidPaletteMode {
  return current === 'herbal-gold' ? 'morning-dew' : 'herbal-gold';
}
