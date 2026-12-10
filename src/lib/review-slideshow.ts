/**
 * Next horizontal offset for one card.
 * Returns null when every card already fits.
 * At the end, the slideshow returns to the first card.
 */
export function nextSlideshowOffset(
  scrollLeft: number,
  clientWidth: number,
  scrollWidth: number,
  step: number,
): number | null {
  if (step <= 0 || scrollWidth <= clientWidth + 4) {
    return null;
  }
  const atEnd = scrollLeft + clientWidth >= scrollWidth - 4;
  if (atEnd) {
    return 0;
  }
  return Math.min(scrollLeft + step, Math.max(0, scrollWidth - clientWidth));
}
