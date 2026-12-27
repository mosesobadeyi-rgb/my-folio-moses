import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CONTENT_PHYSICS_IN } from '../utils/physics';

export default function Preloader({ onComplete, initialRoute }) {
  const containerRef = useRef(null);
  const curtainRef = useRef(null);
  const trioWrapRef = useRef(null);
  const homeIconRef = useRef(null);
  const csIconRef = useRef(null);
  const aboutIconRef = useRef(null);

  // Only skip preloader if explicitly viewing a snapshot modal
  const isDirectSkip = Boolean(initialRoute?.randomWorkId);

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
    const trioWrap = trioWrapRef.current;
    const homeEl = homeIconRef.current;
    const csEl = csIconRef.current;
    const aboutEl = aboutIconRef.current;
    if (!container || !curtain || !trioWrap || !homeEl || !csEl || !aboutEl) return;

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
      const workRows = document.querySelectorAll('#work-page .work-list-row');
      if (workRows.length) gsap.set(workRows, { opacity: 0, y: 20 });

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

      const workRows = document.querySelectorAll('#work-page .work-list-row');
      if (workRows.length) {
        workRows.forEach((el) => gsap.set(el, { clearProps: 'transform,opacity' }));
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

    const runPageReveal = () => {
      const headerEl = document.getElementById('main-header');
      const pillNavEl = document.getElementById('pill-nav-menu');
      const revealTl = gsap.timeline({ onComplete: revealCleanup });

      revealTl.to(curtain, { opacity: 0, duration: 0.45, ease: 'power2.inOut' }, 0);

      if (headerEl) {
        revealTl.fromTo(
          headerEl,
          { opacity: 0, y: -36 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
          0.04
        );
      }
      if (pillNavEl) {
        revealTl.fromTo(
          pillNavEl,
          { opacity: 0, y: -36 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
          0.04
        );
      }

      if (initialRoute?.page === 'work') {
        const workAvatar = document.getElementById('work-target-avatar');
        const workText = document.getElementById('work-hero-text-cta');
        const workRows = document.querySelectorAll('#work-page .work-list-row');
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
        if (workRows.length) {
          revealTl.fromTo(
            workRows,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.62, stagger: 0.05, ease: CONTENT_PHYSICS_IN },
            0.22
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
    };

    if (prefersReducedMotion) {
      const quickTl = gsap.timeline({ onComplete: revealCleanup });
      quickTl
        .fromTo(trioWrap, { opacity: 0 }, { opacity: 1, duration: 0.25 })
        .to(container, { opacity: 0, duration: 0.25, delay: 0.35 });
      return () => quickTl.kill();
    }

    // Sub-element selectors for expressive character motion inside each navbar icon
    const homeTiles = homeEl.querySelectorAll('.pre-home-tile');
    const homeSparkle = homeEl.querySelector('.pre-home-sparkle');
    const csSparkles = csEl.querySelectorAll('.pre-cs-sparkle');
    const aboutHalo = aboutEl.querySelector('.pre-about-halo');
    const aboutSparkle = aboutEl.querySelector('.pre-about-sparkle');

    const ctx = gsap.context(() => {
      const icons = [homeEl, csEl, aboutEl];

      gsap.set(icons, {
        opacity: 0,
        y: 26,
        scale: 0.45,
        transformOrigin: '50% 65%',
      });
      gsap.set([homeTiles, homeSparkle, csSparkles, aboutHalo, aboutSparkle], {
        transformBox: 'fill-box',
        transformOrigin: '50% 50%',
      });

      const tl = gsap.timeline();

      // 1. Elastic Trio Pop-In Entrance
      tl.to(icons, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.52,
        stagger: 0.085,
        ease: 'back.out(1.9)',
      });

      // 2. Home Icon Expression — Squash anticipation, joyful hop, tile wave & sparkle spin
      tl.to(homeEl, { scaleX: 1.16, scaleY: 0.84, y: 4, duration: 0.12, ease: 'power2.in' }, 0.44)
        .to(
          homeEl,
          { scaleX: 0.92, scaleY: 1.14, y: -14, rotation: -10, duration: 0.18, ease: 'power2.out' },
          0.56
        )
        .to(
          homeEl,
          { scaleX: 1, scaleY: 1, y: 0, rotation: 0, duration: 0.42, ease: 'elastic.out(1.15, 0.5)' },
          0.74
        )
        .to(
          homeTiles,
          { scale: 1.18, duration: 0.14, stagger: 0.045, yoyo: true, repeat: 1, ease: 'power2.out' },
          0.56
        )
        .to(
          homeSparkle,
          { rotation: 180, scale: 1.42, duration: 0.24, ease: 'back.out(2)' },
          0.58
        )
        .to(
          homeSparkle,
          { rotation: 0, scale: 1, duration: 0.28, ease: 'power2.inOut' },
          0.84
        );

      // 3. Case Study Pencil Expression — Lean back, double diagonal write-scribble & sparkle twinkle
      tl.to(csEl, { rotation: -14, y: 4, scale: 0.94, duration: 0.12, ease: 'power2.in' }, 0.84)
        .to(csEl, { x: -5, y: -10, rotation: 12, scale: 1.12, duration: 0.13, ease: 'power2.out' }, 0.96)
        .to(csEl, { x: 5, y: -4, rotation: -10, duration: 0.11, ease: 'power1.inOut' }, 1.09)
        .to(csEl, { x: -3, y: -9, rotation: 8, duration: 0.11, ease: 'power1.inOut' }, 1.2)
        .to(
          csEl,
          { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.4, ease: 'elastic.out(1.1, 0.55)' },
          1.31
        )
        .to(
          csSparkles,
          { scale: 1.45, rotation: 90, duration: 0.18, stagger: 0.055, yoyo: true, repeat: 1, ease: 'back.out(2)' },
          0.98
        );

      // 4. About Idea-Head Expression — Squash, eureka leap, glowing halo pulse & inner star burst
      tl.to(aboutEl, { scaleX: 1.15, scaleY: 0.85, y: 4, duration: 0.12, ease: 'power2.in' }, 1.26)
        .to(
          aboutEl,
          { scaleX: 0.92, scaleY: 1.15, y: -15, rotation: 9, duration: 0.18, ease: 'power2.out' },
          1.38
        )
        .to(
          aboutEl,
          { scaleX: 1, scaleY: 1, y: 0, rotation: 0, duration: 0.42, ease: 'elastic.out(1.15, 0.5)' },
          1.56
        )
        .to(
          aboutHalo,
          { scale: 1.28, opacity: 0.95, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' },
          1.4
        )
        .to(
          aboutSparkle,
          { rotation: 180, scale: 1.42, duration: 0.24, ease: 'back.out(2.2)' },
          1.4
        )
        .to(
          aboutSparkle,
          { rotation: 0, scale: 1, duration: 0.28, ease: 'power2.inOut' },
          1.66
        );

      // 5. Settle cleanly back to start pose, then Finale Lift & Page Reveal
      tl.to(
        icons,
        {
          y: -26,
          scale: 0.86,
          opacity: 0,
          duration: 0.36,
          stagger: 0.05,
          ease: 'power3.in',
        },
        2.12
      );
      tl.add(runPageReveal, 2.28);
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [isDirectSkip, onComplete, initialRoute]);

  if (isDirectSkip) return null;

  return (
    <div
      ref={containerRef}
      id="preloader-overlay"
      className="fixed inset-0 z-[99999] flex items-center justify-center pointer-events-none select-none overflow-hidden"
    >
      {/* Clean Background Curtain */}
      <div
        ref={curtainRef}
        className="preloader-curtain absolute inset-0 bg-[#FFFFFF] pointer-events-auto"
      />

      {/* Centered Navbar Icons Trio with Expressive Motion */}
      <div
        ref={trioWrapRef}
        className="relative z-10 flex items-center justify-center gap-6 sm:gap-8"
        aria-label="Loading"
      >
        {/* 1. Home Icon (Blue 3-tile grid + sparkle) */}
        <div
          ref={homeIconRef}
          className="w-[52px] h-[52px] sm:w-[60px] sm:h-[60px] flex items-center justify-center will-change-transform"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pre-nav-home-light" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#60A5FA" />
              </linearGradient>
              <linearGradient id="pre-nav-home-deep" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>
            <rect
              x="3"
              y="3"
              width="7.5"
              height="7.5"
              rx="2.4"
              fill="url(#pre-nav-home-light)"
              stroke="#38BDF8"
              strokeWidth="1.2"
              className="pre-home-tile"
            />
            <rect
              x="13.5"
              y="3"
              width="7.5"
              height="7.5"
              rx="2.4"
              fill="url(#pre-nav-home-light)"
              stroke="#38BDF8"
              strokeWidth="1.2"
              className="pre-home-tile"
            />
            <rect
              x="3"
              y="13.5"
              width="7.5"
              height="7.5"
              rx="2.4"
              fill="url(#pre-nav-home-deep)"
              stroke="#1D4ED8"
              strokeWidth="1.2"
              className="pre-home-tile"
            />
            <path
              d="M17.25 13.2C17.6 15.3 18.7 16.4 20.8 16.75C18.7 17.1 17.6 18.2 17.25 20.3C16.9 18.2 15.8 17.1 13.7 16.75C15.8 16.4 16.9 15.3 17.25 13.2Z"
              fill="url(#pre-nav-home-deep)"
              stroke="#1D4ED8"
              strokeWidth="1.1"
              strokeLinejoin="round"
              className="pre-home-sparkle"
            />
          </svg>
        </div>

        {/* 2. Case Study Icon (Purple rounded pencil + 3 sparkles) */}
        <div
          ref={csIconRef}
          className="w-[52px] h-[52px] sm:w-[60px] sm:h-[60px] flex items-center justify-center will-change-transform"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pre-nav-cs-body" x1="4" y1="20" x2="18" y2="6" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#9333EA" />
              </linearGradient>
              <linearGradient id="pre-nav-cs-cap" x1="13" y1="4" x2="21" y2="11" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#A855F7" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            <path
              d="M15.4 3.8C16.6 2.6 18.5 2.6 19.7 3.8L20.2 4.3C21.4 5.5 21.4 7.4 20.2 8.6L9.7 19.1C9.2 19.6 8.6 19.95 7.9 20.1L4.6 20.75C3.85 20.9 3.15 20.2 3.3 19.45L3.95 16.15C4.1 15.45 4.45 14.85 4.95 14.35L15.4 3.8Z"
              fill="url(#pre-nav-cs-body)"
              stroke="#6D28D9"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <path
              d="M15.4 3.8C16.6 2.6 18.5 2.6 19.7 3.8L20.2 4.3C21.4 5.5 21.4 7.4 20.2 8.6L16.7 12.1L11.9 7.3L15.4 3.8Z"
              fill="url(#pre-nav-cs-cap)"
              stroke="#7C3AED"
              strokeWidth="1.05"
              strokeLinejoin="round"
            />
            <path
              d="M13.2 9.4L7.7 14.9"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M6.3 4.3C6.65 5.95 7.35 6.65 9 7C7.35 7.35 6.65 8.05 6.3 9.7C5.95 8.05 5.25 7.35 3.6 7C5.25 6.65 5.95 5.95 6.3 4.3Z"
              fill="#C084FC"
              stroke="#9333EA"
              strokeWidth="0.85"
              strokeLinejoin="round"
              className="pre-cs-sparkle"
            />
            <path
              d="M14.7 16.9C14.95 17.95 15.45 18.45 16.5 18.7C15.45 18.95 14.95 19.45 14.7 20.5C14.45 19.45 13.95 18.95 12.9 18.7C13.95 18.45 14.45 17.95 14.7 16.9Z"
              fill="#9333EA"
              stroke="#7C3AED"
              strokeWidth="0.75"
              strokeLinejoin="round"
              className="pre-cs-sparkle"
            />
            <path
              d="M19.2 15.1C19.5 16.45 20.1 17.05 21.45 17.35C20.1 17.65 19.5 18.25 19.2 19.6C18.9 18.25 18.3 17.65 16.95 17.35C18.3 17.05 18.9 16.45 19.2 15.1Z"
              fill="#C4B5FD"
              stroke="#9333EA"
              strokeWidth="0.8"
              strokeLinejoin="round"
              className="pre-cs-sparkle"
            />
          </svg>
        </div>

        {/* 3. About Icon (Gold profile head + inner white sparkle) */}
        <div
          ref={aboutIconRef}
          className="w-[52px] h-[52px] sm:w-[60px] sm:h-[60px] flex items-center justify-center will-change-transform"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pre-nav-about-head" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="55%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            <path
              d="M12.6 3C8.5 3 5.5 5.9 5.5 9.8C5.5 10.6 5.2 11.4 4.5 12.4L3.8 13.4C3.5 13.9 3.8 14.5 4.4 14.6L5.5 14.8V16.7C5.5 17.9 6.4 18.8 7.6 18.8H9.2V20.5C9.2 20.9 9.5 21.2 9.9 21.2H16.2C16.6 21.2 16.9 20.9 16.9 20.5V17.4C18.8 16 19.9 13.7 19.9 10.9C19.9 6.3 16.7 3 12.6 3Z"
              fill="url(#pre-nav-about-head)"
              stroke="#D97706"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <circle
              cx="13.2"
              cy="10.4"
              r="4.1"
              fill="#FDE68A"
              fillOpacity="0.45"
              stroke="#FEF9C3"
              strokeWidth="0.9"
              className="pre-about-halo"
            />
            <path
              d="M13.2 7.5C13.5 9.1 14.3 9.9 15.9 10.2C14.3 10.5 13.5 11.3 13.2 12.9C12.9 11.3 12.1 10.5 10.5 10.2C12.1 9.9 12.9 9.1 13.2 7.5Z"
              fill="#FFFFFF"
              className="pre-about-sparkle"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
