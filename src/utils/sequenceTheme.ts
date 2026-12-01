/**
 * Computes smooth continuous background and accent colors for the cinematic hero banner.
 *
 * Real footage transition timings:
 * - 0.00 to 0.46: Deep dark aubergine / plum (rgb(34, 14, 22))
 * - 0.46 to 0.68: Smooth cubic interpolation between Deep Plum and Warm Ivory
 * - 0.68 to 1.00: Warm Ivory (rgb(247, 238, 223))
 */

export function getSequenceStageColor(progress: number): string {
  if (progress <= 0.46) {
    return 'rgb(34, 14, 22)';
  }
  if (progress >= 0.68) {
    return 'rgb(247, 238, 223)';
  }
  const t = (progress - 0.46) / 0.22;
  // Smooth cubic easing: t * t * (3 - 2 * t)
  const ease = t * t * (3 - 2 * t);
  const r = Math.round(34 + (247 - 34) * ease);
  const g = Math.round(14 + (238 - 14) * ease);
  const b = Math.round(22 + (223 - 22) * ease);
  return `rgb(${r}, ${g}, ${b})`;
}

export function isSequenceLightTone(progress: number): boolean {
  return progress >= 0.58;
}
