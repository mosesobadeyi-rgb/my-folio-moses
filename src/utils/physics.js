import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

// Register GSAP CustomEase plugin once globally
gsap.registerPlugin(CustomEase);

/**
 * Balanced Cubic-Bezier "Ease-In-Out Quart" Transition System
 * CSS equivalent:
 *   transition: transform 550ms cubic-bezier(0.77, 0.00, 0.18, 1.00), opacity 385ms ease;
 * GPU-composited (transform & opacity only) with prefers-reduced-motion support.
 */
export const EASE_IN_OUT_QUART = CustomEase.create(
  'easeInOutQuart',
  'M0,0 C0.77,0 0.18,1 1,1'
);

export const EASE_CSS_DEFAULT = CustomEase.create(
  'cssEase',
  'M0,0 C0.25,0.1 0.25,1 1,1'
);

export const QUART_TRANSFORM_DURATION = 0.55; // 550ms
export const QUART_OPACITY_DURATION = 0.385;  // 385ms

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Unified aliases across all screens and components
export const FLUID_SPRING_IN = EASE_IN_OUT_QUART;
export const FLUID_SPRING_OUT = EASE_IN_OUT_QUART;
export const FLUID_SPRING_DEPTH = EASE_IN_OUT_QUART;
export const FLUID_SPRING_CONTENT = EASE_IN_OUT_QUART;
export const FLUID_SPRING_SETTLE = EASE_IN_OUT_QUART;
export const SCREEN_PHYSICS_IN = EASE_IN_OUT_QUART;
export const SCREEN_PHYSICS_OUT = EASE_IN_OUT_QUART;
export const APPLE_LIQUID_IN = EASE_IN_OUT_QUART;
export const APPLE_LIQUID_OUT = EASE_IN_OUT_QUART;
export const SPRING_SETTLE = EASE_IN_OUT_QUART;
export const CONTENT_PHYSICS_IN = EASE_IN_OUT_QUART;
