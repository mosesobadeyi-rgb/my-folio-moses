import { useEffect, useState, useRef, useCallback, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLUID_SPRING_IN, FLUID_SPRING_OUT, FLUID_SPRING_DEPTH, FLUID_SPRING_CONTENT } from './utils/physics';
import { projectsData } from './data/projectsData';
import { randomWorksData } from './data/randomWorksData';
import { applyTheme, getSystemTheme } from './utils/theme';

import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HomeSnapshots from './components/HomeSnapshots';
import Footer from './components/Footer';

// Full Screen Page Overlay Screens
import AboutPage from './components/AboutPage';
import WorkPage from './components/WorkPage';
import CaseStudyPage from './components/CaseStudyPage';
const RandomWorkViewer = lazy(() => import('./components/RandomWorkViewer'));

// Helper to parse initial state synchronously from URL hash
function getInitialRoute() {
  if (typeof window === 'undefined') return { page: null, caseStudySlug: null, randomWorkId: null };
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === 'home') return { page: null, caseStudySlug: null, randomWorkId: null };
  if (hash === 'about' || hash === 'work') return { page: hash, caseStudySlug: null, randomWorkId: null };
  if (hash.startsWith('project-')) return { page: null, caseStudySlug: hash.replace('project-', ''), randomWorkId: null };
  if (hash.startsWith('snapshot-')) return { page: null, caseStudySlug: null, randomWorkId: hash.replace('snapshot-', '') };
  return { page: null, caseStudySlug: null, randomWorkId: null };
}

function App() {
  const [initialRoute] = useState(getInitialRoute);
  const [activePage, setActivePage] = useState(() => initialRoute.page);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(() => {
    if (!initialRoute.caseStudySlug) return null;
    return projectsData.find((p) => p.slug === initialRoute.caseStudySlug || String(p.id) === initialRoute.caseStudySlug) || null;
  });
  const [selectedRandomWork, setSelectedRandomWork] = useState(() => {
    if (!initialRoute.randomWorkId) return null;
    return randomWorksData.find((w) => w.id === initialRoute.randomWorkId) || null;
  });
  const lenisRef = useRef(null);
  const mainRef = useRef(null);
  const homeScrollPosRef = useRef(0);
  const isOverlayActiveRef = useRef(false);

  // Keep ref updated with overlay status and animate background main depth with fluid spring physics
  useEffect(() => {
    const isOverlay = activePage !== null || selectedCaseStudy !== null || selectedRandomWork !== null;
    isOverlayActiveRef.current = isOverlay;

    const mainEl = mainRef.current;
    if (mainEl && window.__hasIntroLoaded) {
      gsap.killTweensOf(mainEl);
      if (isOverlay) {
        gsap.to(mainEl, {
          scale: 0.945,
          y: -10,
          opacity: 0.62,
          duration: 0.55,
          ease: FLUID_SPRING_OUT,
          transformOrigin: 'center 40%'
        });
      } else {
        const heroAvatar = mainEl.querySelector('#hero-target-avatar');
        if (heroAvatar) {
          gsap.set(heroAvatar, { opacity: 1, clearProps: 'opacity' });
          heroAvatar.style.opacity = '1';
        }
        gsap.to(mainEl, {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.78,
          ease: FLUID_SPRING_DEPTH,
          transformOrigin: 'center 40%',
          onComplete: () => {
            gsap.set(mainEl, { transform: 'translate3d(0, 0, 0)' });
          }
        });
      }
    }
  }, [activePage, selectedCaseStudy, selectedRandomWork]);

  // Window scroll fallback listener to track homepage scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (!isOverlayActiveRef.current) {
        homeScrollPosRef.current = window.scrollY || 0;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Follow OS/phone prefers-color-scheme changes live while preserving manual lamp-switch overrides until system theme changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      applyTheme(getSystemTheme(), false);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Parse state from URL hash
  const parseHashState = useCallback(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash || hash === 'home') {
      return { page: null, caseStudySlug: null, randomWorkId: null };
    }
    if (hash === 'about' || hash === 'work') {
      return { page: hash, caseStudySlug: null, randomWorkId: null };
    }
    if (hash.startsWith('project-') || hash.startsWith('case-study-')) {
      return { page: null, caseStudySlug: hash.replace(/^(project|case-study)-/, ''), randomWorkId: null };
    }
    if (hash.startsWith('snapshot-')) {
      return { page: null, caseStudySlug: null, randomWorkId: hash.replace('snapshot-', '') };
    }
    return { page: null, caseStudySlug: null, randomWorkId: null };
  }, []);

  // Home entrance animation when closing overlays with fluid physics spring rebound
  const triggerHomeAnimation = useCallback(() => {
    const targetY = homeScrollPosRef.current || 0;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { immediate: true });
    } else {
      window.scrollTo(0, targetY);
    }

    const mainEl = mainRef.current;
    if (mainEl) {
      gsap.killTweensOf(mainEl);
      gsap.fromTo(mainEl,
        { opacity: 0.62, scale: 0.945, y: -10 },
        { 
          opacity: 1, 
          scale: 1, 
          y: 0, 
          duration: 0.78, 
          ease: FLUID_SPRING_DEPTH, 
          transformOrigin: 'center 40%',
          onComplete: () => {
            gsap.set(mainEl, { transform: 'translate3d(0, 0, 0)' });
          }
        }
      );
      const heroAvatar = mainEl.querySelector('#hero-target-avatar');
      if (heroAvatar) {
        gsap.set(heroAvatar, { opacity: 1, clearProps: 'opacity' });
        heroAvatar.style.opacity = '1';
      }
      const heroText = mainEl.querySelector('#hero-text-cta');
      if (heroText) gsap.set(heroText, { clearProps: 'transform,opacity' });

      const heroEls = mainEl.querySelectorAll('.hero-fade, h1');
      if (heroEls.length > 0) {
        gsap.fromTo(heroEls,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.72, delay: 0.1, stagger: 0.045, ease: FLUID_SPRING_CONTENT }
        );
      }
    }
  }, []);

  // Apply target state to views
  const applyNavigationState = useCallback((targetState, animateHome = true) => {
    const { page, caseStudySlug, randomWorkId } = targetState;
    const project = caseStudySlug
      ? projectsData.find((p) => p.slug === caseStudySlug || String(p.id) === caseStudySlug)
      : null;
    const work = randomWorkId
      ? randomWorksData.find((w) => w.id === randomWorkId)
      : null;

    if (!page && !project && !work) {
      setActivePage(null);
      setSelectedCaseStudy(null);
      setSelectedRandomWork(null);
      if (animateHome) triggerHomeAnimation();
    } else {
      setActivePage(page || null);
      setSelectedCaseStudy(project || null);
      setSelectedRandomWork(work || null);
    }
  }, [triggerHomeAnimation]);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.65,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.15,
      smoothTouch: false,
    });
    lenisRef.current = lenis;
    window.lenis = lenis;

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      if (!isOverlayActiveRef.current) {
        homeScrollPosRef.current = e.scroll || window.scrollY || 0;
      }
    });

    const rafHandler = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafHandler);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.remove(rafHandler);
    };
  }, []);

  // Stop Lenis while an overlay is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (activePage !== null || selectedCaseStudy !== null || selectedRandomWork !== null) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [activePage, selectedCaseStudy, selectedRandomWork]);

  // Track last navigation time to prevent duplicate triggers between native browser gestures and touch events
  const lastNavTimeRef = useRef(0);

  const navigateHistory = useCallback((direction) => {
    const now = Date.now();
    if (now - lastNavTimeRef.current < 450) return;
    lastNavTimeRef.current = now;
    if (direction === 'back') {
      window.history.back();
    } else {
      window.history.forward();
    }
  }, []);

  // Handle Browser History Back / Forward navigation (popstate event)
  useEffect(() => {
    // Initial mount: Check hash and seed initial state if missing
    const initial = parseHashState();
    if (initial.page || initial.caseStudySlug || initial.randomWorkId) {
      applyNavigationState(initial, false);
      window.history.replaceState(initial, '', window.location.hash);
    } else {
      window.history.replaceState({ page: null, caseStudySlug: null, randomWorkId: null }, '', window.location.pathname);
    }

    const handlePopState = (event) => {
      lastNavTimeRef.current = Date.now();
      const state = event.state || parseHashState();
      applyNavigationState(state, true);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [parseHashState, applyNavigationState]);

  // Native phone edge gesture swipe support (left-to-right to go back, right-to-left to go forward)
  useEffect(() => {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;
    let isTracking = false;

    const handleTouchStart = (e) => {
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      const isNearLeftEdge = touch.clientX <= 48;
      const isNearRightEdge = touch.clientX >= window.innerWidth - 48;

      if (isNearLeftEdge || isNearRightEdge) {
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        touchStartTime = Date.now();
        isTracking = true;
      } else {
        isTracking = false;
      }
    };

    const handleTouchEnd = (e) => {
      if (!isTracking) return;
      isTracking = false;
      if (e.changedTouches.length !== 1) return;
      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchStartX;
      const deltaY = touch.clientY - touchStartY;
      const duration = Date.now() - touchStartTime;

      // Ensure gesture is intentional swipe: completed within 650ms, predominantly horizontal, and sufficient distance
      if (duration > 650) return;
      if (Math.abs(deltaY) > Math.abs(deltaX) * 0.65) return;

      // Swiped from left edge inwards (mobile back gesture)
      if (touchStartX <= 48 && deltaX > 55) {
        navigateHistory('back');
      }
      // Swiped from right edge inwards (mobile forward gesture)
      else if (touchStartX >= window.innerWidth - 48 && deltaX < -55) {
        navigateHistory('forward');
      }
    };

    const handleTouchCancel = () => {
      isTracking = false;
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchCancel, { passive: true });

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchCancel);
    };
  }, [navigateHistory]);

  // Desktop keyboard Escape key shortcut to go back
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
        if (selectedRandomWork) {
          handleSelectRandomWork(null);
        } else if (selectedCaseStudy) {
          handleSelectCaseStudy(null);
        } else if (activePage) {
          handleOpenPage(null);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedRandomWork, selectedCaseStudy, activePage]);

  // Open Page
  const handleOpenPage = (pg) => {
    if (pg === null) {
      if (activePage !== null || selectedCaseStudy !== null || selectedRandomWork !== null) {
        if (window.history.state && (window.history.state.page || window.history.state.caseStudySlug || window.history.state.randomWorkId)) {
          navigateHistory('back');
        } else {
          window.history.pushState({ page: null, caseStudySlug: null, randomWorkId: null }, '', window.location.pathname);
          applyNavigationState({ page: null, caseStudySlug: null, randomWorkId: null }, true);
        }
      }
    } else {
      const newState = { page: pg, caseStudySlug: null, randomWorkId: null };
      window.history.pushState(newState, '', `#${pg}`);
      applyNavigationState(newState, false);
    }
  };

  // Select Case Study
  const handleSelectCaseStudy = (project, isReplace = false) => {
    if (project) {
      const targetPage = activePage || 'work';
      const newState = { page: targetPage, caseStudySlug: project.slug, randomWorkId: null };
      if (isReplace) {
        window.history.replaceState(newState, '', `#project-${project.slug}`);
      } else {
        window.history.pushState(newState, '', `#project-${project.slug}`);
      }
      applyNavigationState(newState, false);
    } else {
      const targetPage = 'work';
      const fallbackState = { page: targetPage, caseStudySlug: null, randomWorkId: null };
      window.history.pushState(fallbackState, '', `#${targetPage}`);
      applyNavigationState(fallbackState, false);
    }
  };

  // Select Random Work Snapshot
  const handleSelectRandomWork = (work, isReplace = false) => {
    if (work) {
      const newState = { page: activePage, caseStudySlug: null, randomWorkId: work.id };
      if (isReplace) {
        window.history.replaceState(newState, '', `#snapshot-${work.id}`);
      } else {
        window.history.pushState(newState, '', `#snapshot-${work.id}`);
      }
      applyNavigationState(newState, false);
    } else {
      if (window.history.state?.randomWorkId) {
        navigateHistory('back');
      } else {
        const fallbackState = { page: activePage, caseStudySlug: null, randomWorkId: null };
        window.history.pushState(fallbackState, '', activePage ? `#${activePage}` : window.location.pathname);
        applyNavigationState(fallbackState, false);
      }
    }
  };

  // Direct navigation to Home screen from any screen page or state
  const handleGoHome = useCallback(() => {
    const hadOverlay = activePage !== null || selectedCaseStudy !== null || selectedRandomWork !== null;
    homeScrollPosRef.current = 0;

    // Direct clean state in history
    window.history.pushState({ page: null, caseStudySlug: null, randomWorkId: null }, '', window.location.pathname);

    // Reset all overlay states
    setActivePage(null);
    setSelectedCaseStudy(null);
    setSelectedRandomWork(null);

    // Always scroll directly to top of home screen
    if (lenisRef.current) {
      if (hadOverlay) {
        lenisRef.current.scrollTo(0, { immediate: true });
        triggerHomeAnimation();
      } else {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      }
    } else {
      window.scrollTo({ top: 0, behavior: hadOverlay ? 'auto' : 'smooth' });
      if (hadOverlay) triggerHomeAnimation();
    }
  }, [activePage, selectedCaseStudy, selectedRandomWork, triggerHomeAnimation]);

  return (
    <div className="relative min-h-screen bg-[var(--ds-page)] text-charcoal antialiased overflow-x-clip">
      <Preloader initialRoute={initialRoute} />
      <Navbar 
        onOpenPage={handleOpenPage} 
        onGoHome={handleGoHome}
        isCaseStudyOpen={selectedCaseStudy !== null}
        isRandomWorkOpen={selectedRandomWork !== null}
        activePage={activePage}
      />
      <main 
        ref={mainRef} 
        className="site-main-curtain relative z-[2] bg-[#FFFFFF] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.12)]"
        style={{ position: 'relative', zIndex: 2, backgroundColor: 'var(--ds-page)', transform: 'translate3d(0, 0, 0)' }}
      >
        <Hero />
        <HomeSnapshots onSelectRandomWork={handleSelectRandomWork} onOpenPage={handleOpenPage} />
      </main>

      {/* Pure Sticky Reveal Curtain Footer */}
      <Footer onOpenPage={handleOpenPage} className="sticky-reveal-footer" />

      {/* Full Screen Page Overlays (Code-split with Suspense) */}
      <Suspense fallback={null}>
        <AboutPage isOpen={activePage === 'about'} onClose={() => handleOpenPage(null)} onOpenPage={handleOpenPage} />
        <WorkPage
          isOpen={activePage === 'work'}
          onClose={() => handleOpenPage(null)}
          onOpenPage={handleOpenPage}
          onSelectCaseStudy={handleSelectCaseStudy}
          onSelectRandomWork={handleSelectRandomWork}
        />
        <CaseStudyPage 
          project={selectedCaseStudy} 
          onSelectCaseStudy={handleSelectCaseStudy}
          onClose={() => handleSelectCaseStudy(null)} 
          onOpenPage={handleOpenPage} 
        />
        <RandomWorkViewer
          activeWork={selectedRandomWork}
          onClose={() => handleSelectRandomWork(null)}
          onSelectWork={(work) => handleSelectRandomWork(work, true)}
          onOpenPage={handleOpenPage}
        />
      </Suspense>
    </div>
  );
}

export default App;
