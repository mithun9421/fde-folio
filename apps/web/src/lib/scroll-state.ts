/**
 * Frame-rate shared scroll state. Written by SmoothScroller's Lenis loop,
 * read per-frame by the fluid sim and velocity-skew marquee. A mutable
 * module singleton is intentional here: it avoids re-rendering React on
 * every scroll frame.
 */
export const scrollState = {
  velocity: 0,
  progress: 0,
};
