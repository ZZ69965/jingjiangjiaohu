export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Turn horizontal drag distance into a small preview progress. The opening
 * movement stays intentionally short: once the drag crosses the completion
 * threshold, CSS completes the rest of the transition.
 */
export function swipePreview(distance: number, viewportWidth: number): number {
  if (viewportWidth <= 0 || distance <= 0) return 0;
  return clamp((distance / viewportWidth) * 2.8, 0, 0.42);
}

export function completesSwipe(distance: number, viewportWidth: number): boolean {
  const threshold = Math.max(54, viewportWidth * 0.12);
  return distance >= threshold;
}

/**
 * Centre-anchored panning limit. A value outside the painted overflow is
 * clamped so the visitor can never drag empty letterboxing into view.
 */
export function clampPan(
  value: number,
  contentSize: number,
  viewportSize: number,
  scale: number,
): number {
  const overflow = Math.max(0, (contentSize * scale - viewportSize) / 2);
  return clamp(value, -overflow, overflow);
}
