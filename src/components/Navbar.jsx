import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { openCalcom, CALCOM_URL, CALCOM_LINK } from '../utils/calcom';

export default function Navbar({ onOpenPage, onGoHome, isCaseStudyOpen, isRandomWorkOpen, activePage }) {
  const [currentTime, setCurrentTime] = useState('');
  const headerRef = useRef(null);
  const liquidPillRef = useRef(null);
  const pillNavRef = useRef(null);
  const buttonRefs = useRef([]);
  const prevPill = useRef({ left: 0, width: 0, isInitialized: false });
  const mobileLiquidPillRef = useRef(null);
  const mobileButtonRefs = useRef([]);
  const mobilePrevPill = useRef({ left: 0, width: 0, isInitialized: false });

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        setCurrentTime(formatter.format(new Date()));
      } catch {
        setCurrentTime(new Date().toLocaleTimeString('en-GB'));
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const [showHeaderCta, setShowHeaderCta] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      // If Case Study screen is open, check its container scroll
      if (isCaseStudyOpen) {
        const csEl = document.querySelector('.case-study-screen');
        if (csEl) {
          setShowHeaderCta(csEl.scrollTop > 80);
          return;
        }
      }

      // If Work page is open, check its container scroll
      if (activePage === 'work') {
        const workEl = document.getElementById('work-page');
        if (workEl) {
          setShowHeaderCta(workEl.scrollTop > 80);
          return;
        }
      }

      // If About page is open, check its container scroll
      if (activePage === 'about') {
        const aboutEl = document.getElementById('about-page');
        if (aboutEl) {
          setShowHeaderCta(aboutEl.scrollTop > 80);
          return;
        }
      }

      // Find hero CTA button or hero banner
      const heroCta = document.querySelector('#hero-text-cta a');
      if (heroCta) {
        const ctaRect = heroCta.getBoundingClientRect();
        // Disappear while in hero section; appear when hero CTA has scrolled past header
        setShowHeaderCta(ctaRect.bottom <= 70);
      } else {
        const heroBanner = document.getElementById('hero-banner') || document.getElementById('home');
        if (heroBanner) {
          const rect = heroBanner.getBoundingClientRect();
          setShowHeaderCta(rect.bottom <= 120);
        } else {
          setShowHeaderCta((window.scrollY || 0) > 300);
        }
      }
    };

    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);

    const csEl = document.querySelector('.case-study-screen');
    if (csEl) csEl.addEventListener('scroll', checkScroll, { passive: true });

    const workEl = document.getElementById('work-page');
    if (workEl) workEl.addEventListener('scroll', checkScroll, { passive: true });

    const aboutEl = document.getElementById('about-page');
    if (aboutEl) aboutEl.addEventListener('scroll', checkScroll, { passive: true });

    if (window.lenis) {
      window.lenis.on('scroll', checkScroll);
    } else {
      const lenisTimer = setTimeout(() => {
        if (window.lenis) {
          window.lenis.on('scroll', checkScroll);
        }
      }, 500);
      checkScroll();
      return () => {
        clearTimeout(lenisTimer);
        window.removeEventListener('scroll', checkScroll);
        window.removeEventListener('resize', checkScroll);
        if (csEl) csEl.removeEventListener('scroll', checkScroll);
        if (workEl) workEl.removeEventListener('scroll', checkScroll);
        if (aboutEl) aboutEl.removeEventListener('scroll', checkScroll);
        if (window.lenis) window.lenis.off('scroll', checkScroll);
      };
    }

    checkScroll();
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
      if (csEl) csEl.removeEventListener('scroll', checkScroll);
      if (workEl) workEl.removeEventListener('scroll', checkScroll);
      if (aboutEl) aboutEl.removeEventListener('scroll', checkScroll);
      if (window.lenis) window.lenis.off('scroll', checkScroll);
    };
  }, [activePage, isCaseStudyOpen]);

  const isLightScreen = true;

  const handleLinkClick = (selector, pageName) => {
    if (selector === '#home' || pageName === 'home') {
      if (onGoHome) {
        onGoHome();
        return;
      }
    }
    if (pageName && onOpenPage) {
      onOpenPage(pageName);
    } else {
      if (onOpenPage) onOpenPage(null);
      const element = document.querySelector(selector);
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 300);
      }
    }
  };

  const navItems = [
    {
      label: 'Home',
      active: activePage === null && !isCaseStudyOpen && !isRandomWorkOpen,
      onClick: () => {
        if (onGoHome) onGoHome();
        else handleLinkClick('#home');
      }
    },
    {
      label: 'Case Study',
      active: activePage === 'work' || isCaseStudyOpen,
      onClick: () => handleLinkClick('#works', 'work')
    },
    {
      label: 'About',
      active: activePage === 'about',
      onClick: () => handleLinkClick('#about', 'about')
    }
  ];

  const activeIndex = navItems.findIndex(item => item.active);

  // Apple style liquid spring animation for active button pill (desktop & mobile)
  useEffect(() => {
    const animatePill = (pill, targetBtn, prevRef) => {
      if (!pill) return;

      if (activeIndex === -1) {
        gsap.to(pill, { opacity: 0, duration: 0.25, ease: 'power2.out' });
        return;
      }

      if (!targetBtn) return;

      const targetLeft = targetBtn.offsetLeft;
      const targetWidth = targetBtn.offsetWidth;
      if (targetWidth === 0) return;

      if (!prevRef.current.isInitialized) {
        gsap.set(pill, {
          left: targetLeft,
          width: targetWidth,
          scaleX: 1,
          scaleY: 1,
          x: 0,
          opacity: 1
        });
        prevRef.current = { left: targetLeft, width: targetWidth, isInitialized: true };
        return;
      }

      const { left: currentLeft, width: currentWidth } = prevRef.current;
      const deltaX = targetLeft - currentLeft;

      if (deltaX === 0 && currentWidth === targetWidth) {
        return;
      }

      prevRef.current = { left: targetLeft, width: targetWidth, isInitialized: true };

      gsap.killTweensOf(pill);

      const isMovingRight = deltaX > 0;
      const startLeft = currentLeft;
      const startRight = currentLeft + currentWidth;
      const endLeft = targetLeft;
      const endRight = targetLeft + targetWidth;

      const proxy = {
        left: startLeft,
        right: startRight,
        scaleY: 1
      };

      const tl = gsap.timeline({
        onUpdate: () => {
          const l = proxy.left;
          const w = Math.max(16, proxy.right - proxy.left);
          gsap.set(pill, {
            left: l,
            width: w,
            scaleY: proxy.scaleY,
            scaleX: 1,
            x: 0,
            transformOrigin: 'center center'
          });
        },
        onComplete: () => {
          gsap.set(pill, {
            left: targetLeft,
            width: targetWidth,
            scaleX: 1,
            scaleY: 1,
            x: 0,
            transformOrigin: 'center center'
          });
        }
      });

      const leadEdge = isMovingRight ? 'right' : 'left';
      const trailEdge = isMovingRight ? 'left' : 'right';
      const leadTarget = isMovingRight ? endRight : endLeft;
      const trailTarget = isMovingRight ? endLeft : endRight;

      tl.to(proxy, {
        [leadEdge]: leadTarget,
        duration: 0.38,
        ease: 'power3.out'
      }, 0)
        .to(proxy, {
          [trailEdge]: trailTarget,
          duration: 0.44,
          ease: 'power3.out'
        }, 0.05)
        .to(proxy, {
          scaleY: 0.94,
          duration: 0.16,
          ease: 'power2.out'
        }, 0)
        .to(proxy, {
          scaleY: 1,
          duration: 0.28,
          ease: 'elastic.out(1.1, 0.6)'
        }, 0.16);
    };

    animatePill(liquidPillRef.current, buttonRefs.current[activeIndex], prevPill);
    animatePill(mobileLiquidPillRef.current, mobileButtonRefs.current[activeIndex], mobilePrevPill);
  }, [activeIndex, activePage, isCaseStudyOpen, isRandomWorkOpen]);

  // Initial layout measurement, font load & window resize handling
  useEffect(() => {
    const syncPill = (pill, targetBtn, prevRef) => {
      if (pill && targetBtn) {
        const left = targetBtn.offsetLeft;
        const width = targetBtn.offsetWidth;
        if (width > 0) {
          gsap.set(pill, {
            left,
            width,
            scaleX: 1,
            scaleY: 1,
            x: 0,
            opacity: 1
          });
          prevRef.current = { left, width, isInitialized: true };
        }
      }
    };

    const updatePosition = () => {
      const activeIdx = navItems.findIndex(item => item.active);
      syncPill(liquidPillRef.current, buttonRefs.current[activeIdx], prevPill);
      syncPill(mobileLiquidPillRef.current, mobileButtonRefs.current[activeIdx], mobilePrevPill);
    };

    const timer = setTimeout(updatePosition, 60);

    if (document.fonts?.ready) {
      document.fonts.ready.then(updatePosition);
    }

    window.addEventListener('resize', updatePosition);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updatePosition);
    };
  }, [activeIndex]);

  return (
    <>
      <header
        ref={headerRef}
        id="main-header"
        className={`fixed left-0 w-full z-[100] pointer-events-none top-[20px] bg-transparent backdrop-blur-none border-none h-[40px] sm:h-[42px] lg:h-[42px] transition-all duration-300 ease-out ${isRandomWorkOpen || isCaseStudyOpen ? 'opacity-0 -translate-y-12 pointer-events-none' : 'opacity-100 translate-y-0'
          }`}
      >
        <div className="w-full h-full px-[30px] flex justify-between items-center relative pointer-events-none">
          <div className="flex flex-col leading-[1.3] text-left cursor-default z-10 pointer-events-auto">
            {/* Time and date */}
            <span
              className={`text-[11px] lg:text-[12px] font-medium leading-[1.3] tabular-nums tracking-normal ${isLightScreen ? 'text-charcoal' : 'text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.3)]'
                }`}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                color: isLightScreen ? 'var(--ds-text)' : '#FFFFFF',
              }}
            >
              Lagos, Nigeria (GMT+1)<br />{currentTime || '00:00:00'}
            </span>
          </div>

          {/* Floating Pill Navbar Container — Centered within Header */}
          <div className="hidden lg:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20">
            <nav
              ref={pillNavRef}
              id="pill-nav-menu"
              className="relative pointer-events-auto flex items-center h-[42px] p-[1px] bg-white/95 backdrop-blur-md border border-black/[0.05] rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] gap-1 overflow-hidden"
            >
              {/* Apple Style Liquid Active Pill Indicator */}
              <div
                ref={liquidPillRef}
                className="absolute top-[1px] bottom-[1px] rounded-full bg-[#ECEEF2] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] pointer-events-none will-change-transform z-0 overflow-hidden"
                style={{ left: 0, width: 0, opacity: 0 }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.02]" />
              </div>

              {navItems.map((item, index) => {
                const isActive = item.active;
                return (
                  <button
                    key={item.label}
                    ref={el => buttonRefs.current[index] = el}
                    onClick={item.onClick}
                    className={`relative z-10 h-full px-4 rounded-full text-[13px] flex items-center justify-center transition-colors duration-200 cursor-pointer select-none leading-none active:scale-[0.98] ${isActive
                      ? 'text-[#111827] font-semibold'
                      : 'text-[#6B7280] hover:text-[#111827] font-medium'
                      }`}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Desktop Right: Design Quote in Hero section, CTA button after Hero section */}
          <div className="hidden lg:flex items-center justify-end z-10 pointer-events-auto relative w-[140px] h-[42px]">
            {/* 3-line design quote displayed in Hero section */}
            <p
              className={`text-right text-[11px] lg:text-[12px] font-medium leading-[1.3] text-[#4B5563] tracking-normal transition-all duration-300 ease-out select-none whitespace-nowrap absolute right-0 top-[5.5px] ${!showHeaderCta
                ? 'opacity-100 pointer-events-auto translate-x-0'
                : 'opacity-0 pointer-events-none translate-x-2'
                }`}
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
            >
              No half measures,<br />
              no compromises,<br />
              just purposeful design.
            </p>

            {/* CTA Button appearing when scrolled after Hero section */}
            <a
              href={CALCOM_URL}
              onClick={openCalcom}
              data-cal-link={CALCOM_LINK}
              data-cal-config='{"layout":"month_view","theme":"dark"}'
              target="_blank"
              rel="noopener noreferrer"
              className={`h-[40px] px-[16px] rounded-full inline-flex items-center justify-center bg-[#0012ff] text-white font-semibold text-[13px] shadow-[0_2px_10px_rgba(0,18,255,0.25),0_1px_3px_rgba(0,0,0,0.08)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-300 ease-out cursor-pointer active:scale-[0.98] absolute right-0 top-1/2 -translate-y-1/2 ${showHeaderCta
                ? 'opacity-100 pointer-events-auto scale-100'
                : 'opacity-0 pointer-events-none scale-95'
                }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
              data-cursor="link"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/[0.1] pointer-events-none" />
              <span className="relative z-10">Get in touch</span>
            </a>
          </div>

          {/* Mobile Right: Get in touch CTA appearing when scrolled */}
          <div className="flex lg:hidden items-center justify-end z-10 pointer-events-auto relative">
            <a
              href={CALCOM_URL}
              onClick={openCalcom}
              data-cal-link={CALCOM_LINK}
              data-cal-config='{"layout":"month_view","theme":"dark"}'
              target="_blank"
              rel="noopener noreferrer"
              className={`h-[36px] sm:h-[38px] px-[14px] rounded-full inline-flex items-center justify-center bg-[#0012ff] text-white font-semibold text-[12px] shadow-[0_2px_10px_rgba(0,18,255,0.25),0_1px_3px_rgba(0,0,0,0.08)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-300 ease-out cursor-pointer active:scale-[0.98] ${showHeaderCta
                ? 'opacity-100 pointer-events-auto scale-100'
                : 'opacity-0 pointer-events-none scale-95'
                }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
              data-cursor="link"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/[0.1] pointer-events-none" />
              <span className="relative z-10">Get in touch</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Floating Pill Navbar (< lg) */}
      <div
        className={`lg:hidden fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom,0px)+18px)] z-[100] flex items-center justify-center pointer-events-none transition-all duration-300 ease-out ${isRandomWorkOpen || isCaseStudyOpen
          ? 'opacity-0 translate-y-12 pointer-events-none'
          : 'opacity-100 translate-y-0'
          }`}
      >
        <nav
          id="mobile-pill-nav-menu"
          aria-label="Mobile Navigation"
          className="relative pointer-events-auto flex items-center h-[50px] sm:h-[52px] p-[1px] bg-white/95 backdrop-blur-md border border-black/[0.05] rounded-full shadow-[0_8px_28px_rgba(0,0,0,0.12),0_1px_3px_rgba(0,0,0,0.06)] gap-1 overflow-hidden"
        >
          {/* Apple Style Liquid Active Pill Indicator (Mobile) */}
          <div
            ref={mobileLiquidPillRef}
            className="absolute top-[1px] bottom-[1px] rounded-full bg-[#ECEEF2] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] pointer-events-none will-change-transform z-0 overflow-hidden"
            style={{ left: 0, width: 0, opacity: 0 }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.02]" />
          </div>

          {navItems.map((item, index) => {
            const isActive = item.active;
            return (
              <button
                key={item.label}
                ref={el => mobileButtonRefs.current[index] = el}
                type="button"
                onClick={item.onClick}
                className={`relative z-10 h-full px-4 sm:px-5 rounded-full text-[14px] flex items-center justify-center transition-colors duration-200 cursor-pointer select-none leading-none active:scale-[0.98] ${isActive
                  ? 'text-[#111827] font-semibold'
                  : 'text-[#6B7280] hover:text-[#111827] font-medium'
                  }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
