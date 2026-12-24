import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CONTENT_PHYSICS_IN } from '../utils/physics';

const CONFETTI_COLORS = [
  '#FFE27A',
  '#FF8A65',
  '#FF6BC9',
  '#9B8CFF',
  '#38BDF8',
  '#2563EB',
  '#0012FF',
];

const CONFETTI_PIECES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2 + (i % 2 === 0 ? 0.14 : -0.1);
  const dist = 140 + ((i * 47) % 120);
  const size = 8 + (i % 4) * 2.5;
  return {
    id: i,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    angle,
    dist,
    w: size,
    h: Math.round(size * (i % 3 === 0 ? 0.55 : 0.85)),
    rot: ((i * 73) % 360) - 180,
    spin: (i % 2 === 0 ? 1 : -1) * (180 + ((i * 41) % 220)),
  };
});

export default function Preloader({ onComplete, initialRoute }) {
  const containerRef = useRef(null);
  const curtainRef = useRef(null);
  const wordmarkWrapRef = useRef(null);
  const figureRef = useRef(null);
  const haloWrapRef = useRef(null);
  const haloStarRef = useRef(null);
  const confettiRefs = useRef([]);

  // Only skip preloader if explicitly viewing a snapshot modal
  const isDirectSkip = Boolean(initialRoute?.randomWorkId);
  const targetPage = initialRoute?.page;

  useEffect(() => {
    if (isDirectSkip) {
      window.__hasIntroLoaded = true;
      if (onComplete) onComplete();
    }
  }, [isDirectSkip, onComplete]);

  useEffect(() => {
    if (isDirectSkip) return;

    window.scrollTo(0, 0);
    if (document.documentElement) document.documentElement.scrollTop = 0;

    const container = containerRef.current;
    const curtain = curtainRef.current;
    const wordmarkWrap = wordmarkWrapRef.current;
    const figure = figureRef.current;
    if (!container || !curtain || !wordmarkWrap || !figure) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Stage header, pill nav, and page-specific elements for choreographed entrance
    const initialHeader = document.getElementById('main-header');
    const initialPillNav = document.getElementById('pill-nav-menu');
    const initialSnapshots = document.getElementById('snapshots');
    const initialHeroAvatar = document.getElementById('hero-target-avatar');
    const initialHeroText = document.getElementById('hero-text-cta');

    if (!window.__hasIntroLoaded) {
      if (initialHeader) gsap.set(initialHeader, { y: -36, opacity: 0 });
      if (initialPillNav) {
        initialPillNav.style.transition = 'none';
        gsap.set(initialPillNav, { y: -42, opacity: 0 });
      }
      if (initialHeroAvatar) gsap.set(initialHeroAvatar, { opacity: 0, scale: 0.9 });
      if (initialHeroText) gsap.set(initialHeroText, { opacity: 0, y: 20 });
      if (initialSnapshots) gsap.set(initialSnapshots, { y: 32, opacity: 0 });

      const workAvatar = document.getElementById('work-target-avatar');
      if (workAvatar) gsap.set(workAvatar, { opacity: 0, scale: 0.9 });
      const workText = document.getElementById('work-hero-text-cta');
      if (workText) gsap.set(workText, { opacity: 0, y: 24 });
      const workCards = document.querySelectorAll('#work-page .grid > *');
      if (workCards.length) gsap.set(workCards, { opacity: 0, y: 35 });

      const aboutAvatar = document.getElementById('about-target-avatar');
      if (aboutAvatar) gsap.set(aboutAvatar, { opacity: 0, scale: 0.9 });
      const aboutBio = document.getElementById('about-hero-bio');
      if (aboutBio) gsap.set(aboutBio, { opacity: 0, y: 22 });
      const aboutSections = document.querySelectorAll(
        '#about-work-section, #about-stack-section, #about-process-section, #about-info-section'
      );
      if (aboutSections.length) gsap.set(aboutSections, { opacity: 0, y: 30 });

      const csControls = document.getElementById('case-study-header-controls');
      if (csControls) gsap.set(csControls, { opacity: 0, y: -20 });
      const csContent = document.querySelectorAll(
        '.case-study-screen .max-w-\\[90rem\\] > *:not(#case-study-header-controls)'
      );
      if (csContent.length) gsap.set(csContent, { opacity: 0, y: 25 });
    }

    const revealCleanup = () => {
      const allAvatars = document.querySelectorAll(
        '#hero-target-avatar, #work-target-avatar, #about-target-avatar'
      );
      allAvatars.forEach((el) => {
        gsap.set(el, { clearProps: 'transform,opacity', opacity: 1 });
        el.style.opacity = '1';
      });
      gsap.set(container, { display: 'none' });

      const textCtaEl =
        document.getElementById('hero-text-cta') ||
        document.getElementById('work-hero-text-cta') ||
        document.getElementById('about-hero-text-cta');
      if (textCtaEl) gsap.set(textCtaEl, { clearProps: 'transform,opacity' });

      const headerEl = document.getElementById('main-header');
      const pillNavEl = document.getElementById('pill-nav-menu');
      if (headerEl) gsap.set(headerEl, { clearProps: 'transform,opacity' });
      if (pillNavEl) {
        gsap.set(pillNavEl, { clearProps: 'transform,opacity' });
        pillNavEl.style.transition = '';
      }

      const clientsEls = document.querySelectorAll('.hero-clients-item');
      if (clientsEls.length) {
        clientsEls.forEach((el) => gsap.set(el, { clearProps: 'transform,opacity' }));
      }
      const snapshotsEl = document.getElementById('snapshots');
      if (snapshotsEl) gsap.set(snapshotsEl, { clearProps: 'transform,opacity' });

      const workCards = document.querySelectorAll('#work-page .grid > *');
      if (workCards.length) {
        workCards.forEach((el) => gsap.set(el, { clearProps: 'transform,opacity' }));
      }

      const aboutBio = document.getElementById('about-hero-bio');
      if (aboutBio) gsap.set(aboutBio, { clearProps: 'transform,opacity' });
      const aboutSections = document.querySelectorAll(
        '#about-work-section, #about-stack-section, #about-process-section, #about-info-section'
      );
      if (aboutSections.length) {
        aboutSections.forEach((el) => gsap.set(el, { clearProps: 'transform,opacity' }));
      }

      const csControls = document.getElementById('case-study-header-controls');
      if (csControls) gsap.set(csControls, { clearProps: 'transform,opacity' });
      const csContent = document.querySelectorAll(
        '.case-study-screen .max-w-\\[90rem\\] > *:not(#case-study-header-controls)'
      );
      if (csContent.length) {
        csContent.forEach((el) => gsap.set(el, { clearProps: 'transform,opacity' }));
      }

      window.__hasIntroLoaded = true;
      window.dispatchEvent(new CustomEvent('introComplete'));
      if (onComplete) onComplete();
    };

    if (prefersReducedMotion) {
      const quickTl = gsap.timeline({ onComplete: revealCleanup });
      quickTl
        .fromTo(wordmarkWrap, { opacity: 0 }, { opacity: 1, duration: 0.25 })
        .to(container, { opacity: 0, duration: 0.25, delay: 0.35 });
      return () => quickTl.kill();
    }

    const springEase = (t) => 1 - Math.exp(-6 * t) * Math.cos(10 * t);
    const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const clamp01 = (v) => Math.max(0, Math.min(1, v));

    const haloWrapEl = haloWrapRef.current;
    const haloStarEl = haloStarRef.current;

    const TOTAL_ROUTINE_MS = 2500;
    let rafId = null;
    let lastTime = null;
    let simTime = 0;
    let cancelled = false;
    let hasTriggeredExit = false;

    const triggerExit = () => {
      if (hasTriggeredExit) return;
      hasTriggeredExit = true;

      const exitTl = gsap.timeline();

      if (haloWrapEl) {
        exitTl.to(haloWrapEl, { opacity: 0, scale: 0.85, duration: 0.22, ease: 'power2.in' }, 0);
      }
      exitTl.to(
        wordmarkWrap,
        {
          opacity: 0,
          scale: 1.06,
          y: -24,
          rotation: -1.5,
          duration: 0.42,
          ease: 'power3.inOut',
        },
        0.02
      );

      exitTl.add(() => {
        const headerEl = document.getElementById('main-header');
        const pillNavEl = document.getElementById('pill-nav-menu');
        const revealTl = gsap.timeline({ onComplete: revealCleanup });

        revealTl.to(curtain, { opacity: 0, duration: 0.48, ease: 'power2.inOut' }, 0);

        if (headerEl) {
          revealTl.fromTo(
            headerEl,
            { opacity: 0, y: -36 },
            { opacity: 1, y: 0, duration: 0.68, ease: 'power3.out' },
            0.05
          );
        }
        if (pillNavEl) {
          revealTl.fromTo(
            pillNavEl,
            { opacity: 0, y: -36 },
            { opacity: 1, y: 0, duration: 0.68, ease: 'power3.out' },
            0.05
          );
        }

        if (initialRoute?.page === 'work') {
          const workAvatar = document.getElementById('work-target-avatar');
          const workText = document.getElementById('work-hero-text-cta');
          const workCards = document.querySelectorAll('#work-page .grid > *');
          if (workAvatar) {
            revealTl.fromTo(
              workAvatar,
              { opacity: 0, scale: 0.9 },
              { opacity: 1, scale: 1, duration: 0.52, ease: 'power3.out' },
              0.1
            );
          }
          if (workText) {
            revealTl.fromTo(
              workText,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.58, ease: 'power3.out' },
              0.16
            );
          }
          if (workCards.length) {
            revealTl.fromTo(
              workCards,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.68, stagger: 0.04, ease: CONTENT_PHYSICS_IN },
              0.24
            );
          }
        } else if (initialRoute?.page === 'about') {
          const aboutAvatar = document.getElementById('about-target-avatar');
          const aboutBio = document.getElementById('about-hero-bio');
          const aboutSections = document.querySelectorAll(
            '#about-work-section, #about-stack-section, #about-process-section, #about-info-section'
          );
          if (aboutAvatar) {
            revealTl.fromTo(
              aboutAvatar,
              { opacity: 0, scale: 0.9 },
              { opacity: 1, scale: 1, duration: 0.52, ease: 'power3.out' },
              0.1
            );
          }
          if (aboutBio) {
            revealTl.fromTo(
              aboutBio,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.58, ease: 'power3.out' },
              0.16
            );
          }
          if (aboutSections.length) {
            revealTl.fromTo(
              aboutSections,
              { opacity: 0, y: 28 },
              { opacity: 1, y: 0, duration: 0.65, stagger: 0.07, ease: CONTENT_PHYSICS_IN },
              0.24
            );
          }
        } else if (initialRoute?.caseStudySlug) {
          const csControls = document.getElementById('case-study-header-controls');
          const csContent = document.querySelectorAll(
            '.case-study-screen .max-w-\\[90rem\\] > *:not(#case-study-header-controls)'
          );
          if (csControls) {
            revealTl.fromTo(
              csControls,
              { opacity: 0, y: -15 },
              { opacity: 1, y: 0, duration: 0.58, ease: 'power3.out' },
              0.08
            );
          }
          if (csContent.length) {
            revealTl.fromTo(
              csContent,
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.65, stagger: 0.04, ease: CONTENT_PHYSICS_IN },
              0.18
            );
          }
        } else {
          const heroAvatar = document.getElementById('hero-target-avatar');
          const homeText = document.getElementById('hero-text-cta');
          const snapshotsEl = document.getElementById('snapshots');
          const clientsEls = document.querySelectorAll('.hero-clients-item');

          if (heroAvatar) {
            revealTl.fromTo(
              heroAvatar,
              { opacity: 0, scale: 0.88 },
              { opacity: 1, scale: 1, duration: 0.52, ease: 'back.out(1.4)' },
              0.08
            );
          }
          if (homeText) {
            revealTl.fromTo(
              homeText,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.58, ease: 'power3.out' },
              0.14
            );
          }
          if (snapshotsEl) {
            revealTl.fromTo(
              snapshotsEl,
              { opacity: 0, y: 28 },
              { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
              0.24
            );
          }
          if (clientsEls.length > 0) {
            revealTl.fromTo(
              clientsEls,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.58, ease: 'power3.out' },
              0.24
            );
          }
        }
      }, 0.22);
    };

    const tick = (now) => {
      if (cancelled) return;
      if (lastTime === null) {
        lastTime = now;
      } else {
        // Clamp frame delta to <=32ms so a single GC/load tick never causes jumps or drag
        simTime += Math.min(now - lastTime, 32);
        lastTime = now;
      }
      const elapsed = simTime;

      // 1. Bounce-in entrance (0 - 460ms): 0.6 -> 1.08 -> 0.97 -> 1
      let opacity = 1;
      let baseScale = 1;
      if (elapsed < 460) {
        const p = elapsed / 460;
        opacity = clamp01(p / 0.42);
        if (p < 0.55) {
          baseScale = 0.6 + (1.08 - 0.6) * easeOut(p / 0.55);
        } else if (p < 0.8) {
          baseScale = 1.08 + (0.97 - 1.08) * ((p - 0.55) / 0.25);
        } else {
          baseScale = 0.97 + (1 - 0.97) * ((p - 0.8) / 0.2);
        }
      }

      // 2. Cheerful sway (200 - 760ms)
      let figX = 0;
      let figY = 0;
      let figRot = 0;
      let scaleX = 1;
      let scaleY = 1;

      if (elapsed >= 200 && elapsed < 760) {
        const swayP = (elapsed - 200) / 560;
        const env = Math.sin(swayP * Math.PI);
        figX = Math.sin(swayP * Math.PI * 2.2) * 5 * env;
        figRot = Math.sin(swayP * Math.PI * 2.2) * 4.5 * env;
        figY = -Math.abs(Math.sin(swayP * Math.PI * 2.2)) * 3 * env;
      }

      // 3. Windup anticipation (720 - 1020ms)
      if (elapsed >= 720 && elapsed < 1020) {
        const wp = easeInOut((elapsed - 720) / 300);
        figRot = -10.5 * wp;
        figY = 8 * wp;
        scaleX = 1 + 0.08 * wp;
        scaleY = 1 - 0.14 * wp;
      }

      // 4. GPU-composited 2.5D Spin & Squash/Pop (1020 - 1920ms)
      if (elapsed >= 1020 && elapsed < 1920) {
        const sp = clamp01((elapsed - 1020) / 900);
        const theta = easeOut(sp) * Math.PI * 4;
        const bounce = -Math.sin(sp * Math.PI) * 18;

        let squeeze = 1;
        if (elapsed < 1240) {
          const sqP = easeInOut((elapsed - 1020) / 220);
          squeeze = 1 - 0.24 * sqP;
          scaleY = 1 - 0.16 * sqP;
        } else if (elapsed < 1680) {
          const popP = (elapsed - 1240) / 440;
          const s = springEase(popP);
          squeeze = 0.76 + (1 - 0.76) * s;
          scaleY = 0.84 + (1 - 0.84) * s;
        }

        const fake3D = 0.7 + 0.3 * Math.abs(Math.cos(theta));
        scaleX = squeeze * fake3D;
        figY = bounce;
        figRot = -10.5 * (1 - sp) + Math.sin(theta) * 4 * (1 - sp);
      }

      // 5. GPU-composited Confetti Burst (HTML elements using translate3d only)
      for (let i = 0; i < CONFETTI_PIECES.length; i++) {
        const el = confettiRefs.current[i];
        if (!el) continue;
        const piece = CONFETTI_PIECES[i];
        if (elapsed < 1020) {
          el.style.opacity = '0';
        } else if (elapsed < 1240) {
          const p = easeInOut((elapsed - 1020) / 220);
          const r = 18 * (1 - p);
          const cx = Math.cos(piece.angle) * r;
          const cy = Math.sin(piece.angle) * r;
          el.style.opacity = String((p * 0.75).toFixed(2));
          el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(
            1
          )}px, 0) rotate(${piece.rot}deg) scale(${(0.5 + 0.5 * p).toFixed(2)})`;
        } else if (elapsed < 2450) {
          const bp = clamp01((elapsed - 1240) / 1210);
          const spread = easeOut(bp);
          const r = piece.dist * spread;
          const cx = Math.cos(piece.angle) * r;
          const cy = Math.sin(piece.angle) * r + 64 * bp * bp;
          const rot = piece.rot + piece.spin * spread;
          const fade = bp > 0.62 ? 1 - (bp - 0.62) / 0.38 : 1;
          el.style.opacity = String(Math.max(0, fade).toFixed(2));
          el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(
            1
          )}px, 0) rotate(${rot.toFixed(1)}deg) scale(${(1 - 0.2 * bp).toFixed(2)})`;
        } else {
          el.style.opacity = '0';
        }
      }

      // 6. Dizzy wobble & orbiting halo star (1740 - 2460ms)
      let haloAmt = 0;
      if (elapsed >= 1740 && elapsed < 2460) {
        const dp = (elapsed - 1740) / 720;
        const env = Math.sin(dp * Math.PI);
        figX += Math.cos((elapsed - 1740) / 95) * 4.5 * env;
        figY += Math.sin((elapsed - 1740) / 95) * 2.5 * env;
        figRot += Math.sin((elapsed - 1740) / 120) * 3.2 * env;
        haloAmt = env;
      }

      if (haloWrapEl && haloStarEl) {
        haloWrapEl.style.opacity = String(haloAmt.toFixed(3));
        const orbitAngle = elapsed * 0.0072;
        const sx = Math.cos(orbitAngle) * 74;
        const sy = Math.sin(orbitAngle) * 14;
        haloStarEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
      }

      // Single GPU transform write for the entire rasterized Moses wordmark
      wordmarkWrap.style.opacity = String(opacity.toFixed(3));
      figure.style.transform = `translate3d(${figX.toFixed(2)}px, ${figY.toFixed(
        2
      )}px, 0) scale3d(${(baseScale * scaleX).toFixed(4)}, ${(baseScale * scaleY).toFixed(
        4
      )}, 1) rotate(${figRot.toFixed(2)}deg)`;

      if (elapsed < TOTAL_ROUTINE_MS) {
        rafId = requestAnimationFrame(tick);
      } else {
        triggerExit();
      }
    };

    const startAnimation = () => {
      if (cancelled) return;
      rafId = requestAnimationFrame(tick);
    };

    // Wait briefly for Yellowtail font so the wordmark rasterizes cleanly on frame 0
    if (typeof document !== 'undefined' && document.fonts && document.fonts.load) {
      Promise.race([
        document.fonts.load('400 120px "Yellowtail"').catch(() => {}),
        new Promise((resolve) => setTimeout(resolve, 300)),
      ]).then(startAnimation);
    } else {
      startAnimation();
    }

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isDirectSkip, targetPage, onComplete]);

  if (isDirectSkip) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9998] pointer-events-auto flex items-center justify-center select-none overflow-hidden"
    >
      {/* Theme-aware curtain matching Footer showcase aesthetic */}
      <div
        ref={curtainRef}
        className="footer-showcase absolute inset-0 bg-[#F7F7FA] pointer-events-none"
      >
        <div className="footer-streaks pointer-events-none absolute inset-0" aria-hidden="true" />
      </div>

      {/* Centerpiece GPU-Composited Moses Wordmark */}
      <div className="relative z-10 flex items-center justify-center w-full px-5 sm:px-8">
        <div
          ref={wordmarkWrapRef}
          className="relative flex items-center justify-center w-full max-w-[760px] opacity-0 will-change-transform"
        >
          {/* GPU-Composited Confetti Particles (behind wordmark) */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            {CONFETTI_PIECES.map((p, idx) => (
              <div
                key={p.id}
                ref={(el) => {
                  confettiRefs.current[idx] = el;
                }}
                className="absolute will-change-transform"
                style={{
                  width: `${p.w}px`,
                  height: `${p.h}px`,
                  borderRadius: '2px',
                  backgroundColor: p.color,
                  opacity: 0,
                }}
              />
            ))}
          </div>

          {/* GPU-Composited Dizzy Halo & Orbiting 4-Point Star */}
          <div
            ref={haloWrapRef}
            className="pointer-events-none absolute -top-2 sm:top-0 left-1/2 -translate-x-1/2 flex items-center justify-center will-change-transform"
            style={{ width: '164px', height: '42px', opacity: 0 }}
            aria-hidden="true"
          >
            <svg width="164" height="42" viewBox="0 0 164 42" fill="none" className="overflow-visible">
              <ellipse
                cx="82"
                cy="21"
                rx="74"
                ry="14"
                stroke="#38BDF8"
                strokeWidth="2.5"
                strokeDasharray="8 6"
                opacity="0.78"
              />
            </svg>
            <div
              ref={haloStarRef}
              className="absolute will-change-transform"
              style={{ transform: 'translate3d(74px, 0px, 0)' }}
            >
              <svg width="20" height="20" viewBox="-12 -12 24 24" fill="none">
                <path
                  d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5 Z"
                  fill="#FFE27A"
                  stroke="#0012FF"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Static Filter-Free SVG Promoted Once to GPU Texture */}
          <div
            ref={figureRef}
            className="relative z-10 w-full flex items-center justify-center will-change-transform"
            style={{ transformOrigin: '50% 60%', backfaceVisibility: 'hidden' }}
          >
            <svg
              viewBox="0 0 920 420"
              className="w-[82vw] max-w-[640px] h-auto overflow-visible"
              role="img"
              aria-label="Moses"
            >
              <defs>
                <linearGradient id="preloader-moses-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFE27A" />
                  <stop offset="35%" stopColor="#FF8A65" />
                  <stop offset="68%" stopColor="#FF6BC9" />
                  <stop offset="100%" stopColor="#9B8CFF" />
                </linearGradient>
                <linearGradient id="preloader-moses-cobalt" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6E8BFF" />
                  <stop offset="50%" stopColor="#3358FF" />
                  <stop offset="100%" stopColor="#0012FF" />
                </linearGradient>
                <linearGradient id="preloader-moses-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="55%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#4338CA" />
                </linearGradient>
              </defs>

              <g transform="rotate(-7 460 210)">
                {/* Soft layered outer blue aura (zero CPU blur filters) */}
                <text
                  x="466"
                  y="274"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="none"
                  stroke="#0012FF"
                  strokeWidth="52"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  opacity="0.1"
                >
                  Moses
                </text>
                <text
                  x="466"
                  y="270"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="none"
                  stroke="url(#preloader-moses-blue)"
                  strokeWidth="38"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  opacity="0.34"
                >
                  Moses
                </text>

                {/* Crisp outer electric blue stroke */}
                <text
                  x="460"
                  y="258"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="none"
                  stroke="url(#preloader-moses-blue)"
                  strokeWidth="30"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  Moses
                </text>

                {/* Cobalt mid bevel */}
                <text
                  x="460"
                  y="258"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="url(#preloader-moses-cobalt)"
                  stroke="url(#preloader-moses-cobalt)"
                  strokeWidth="14"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  Moses
                </text>

                {/* Multi-color iridescent fill */}
                <text
                  x="460"
                  y="256"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="url(#preloader-moses-fill)"
                >
                  Moses
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
