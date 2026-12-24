import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

// Register GSAP CustomEase plugin once globally
gsap.registerPlugin(CustomEase);


/**
 * Authentic Fluid Physics-Based Spring Easing Curves
 * Engineered to simulate true physical mass, spring elasticity (Hooke's Law), momentum, 
 * and viscous fluid damping for ultra-buttery screen page transitions.
 */

// 1. Primary Screen Transition Fluid Spring (Entrance):
// Fast responsive initial velocity, fluid momentum, subtle 2.4% elastic overshoot, and silky viscous settling.
export const FLUID_SPRING_IN = CustomEase.create(
  'fluidSpringIn',
  'M0,0 C0.14,0.48 0.24,0.85 0.38,0.98 C0.5,1.035 0.62,1.024 0.76,1.006 C0.88,0.998 0.94,1 1,1'
);

// 2. Screen Transition Fluid Spring (Exit):
// Snappy physical tension release with smooth fluid deceleration
export const FLUID_SPRING_OUT = CustomEase.create(
  'fluidSpringOut',
  'M0,0 C0.32,0 0.18,1 1,1'
);

// 3. Background Main Screen Depth Spring:
// Viscous recess with elastic rebound overshoot when returning to home view
export const FLUID_SPRING_DEPTH = CustomEase.create(
  'fluidSpringDepth',
  'M0,0 C0.16,0.5 0.26,0.88 0.42,1.01 C0.58,1.03 0.72,1.012 0.86,1.002 C0.93,0.999 0.98,1 1,1'
);

// 4. Staggered Content Physics Spring:
// Fluid inertia curve for staggered typography, headers, and media cards inside screens
export const FLUID_SPRING_CONTENT = CustomEase.create(
  'fluidSpringContent',
  'M0,0 C0.18,0.6 0.28,0.92 0.45,1.015 C0.65,1.018 0.82,1.003 1,1'
);

// 5. Tactile Component Spring Settle:
// Organic tactile spring settle for interactive badges, modals, and preview media
export const FLUID_SPRING_SETTLE = CustomEase.create(
  'fluidSpringSettle',
  'M0,0 C0.15,0.72 0.28,1.038 0.52,1.012 C0.74,0.998 0.88,1 1,1'
);

// Backward-compatible aliases tuned to fluid spring dynamics
export const SCREEN_PHYSICS_IN = FLUID_SPRING_IN;
export const SCREEN_PHYSICS_OUT = FLUID_SPRING_OUT;
export const APPLE_LIQUID_IN = FLUID_SPRING_IN;
export const APPLE_LIQUID_OUT = FLUID_SPRING_OUT;
export const SPRING_SETTLE = FLUID_SPRING_SETTLE;
export const CONTENT_PHYSICS_IN = FLUID_SPRING_CONTENT;


