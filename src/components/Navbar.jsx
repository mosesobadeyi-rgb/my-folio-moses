import { useState, useEffect, useRef, memo } from 'react';
import gsap from 'gsap';
import { openCalcom, CALCOM_URL, CALCOM_LINK } from '../utils/calcom';
import HeroSoundButton from './HeroSoundButton';
import ProfileLampSwitch from './ProfileLampSwitch';

const LagosClock = memo(function LagosClock({ isLightScreen }) {
  const [currentTime, setCurrentTime] = useState('');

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

  return (
    <span
      className={`text-[11px] lg:text-[12px] font-medium leading-[1.3] tabular-nums tracking-normal ${
        isLightScreen ? 'text-charcoal' : 'text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.3)]'
      }`}
      style={{
        fontFamily: "'Inter', sans-serif",
        fontWeight: 500,
        color: isLightScreen ? 'var(--ds-text)' : '#FFFFFF',
      }}
    >
      Lagos, Nigeria (GMT+1)<br />{currentTime || '00:00:00'}
    </span>
  );
});

export default function Navbar({ onOpenPage, onGoHome, isCaseStudyOpen, isRandomWorkOpen, activePage }) {
  const [iconPulse, setIconPulse] = useState(0);
  const headerRef = useRef(null);
  const liquidPillRef = useRef(null);
  const pillNavRef = useRef(null);
  const buttonRefs = useRef([]);
  const prevPill = useRef({ left: 0, width: 0, isInitialized: false });
  const mobileLiquidPillRef = useRef(null);
  const mobileButtonRefs = useRef([]);
  const mobilePrevPill = useRef({ left: 0, width: 0, isInitialized: false });

  const [showHeaderCta, setShowHeaderCta] = useState(false);
  const [hideDesktopForFooter, setHideDesktopForFooter] = useState(false);
  const [hideMobileForFooter, setHideMobileForFooter] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      // If Case Study screen is open, check its container scroll
      if (isCaseStudyOpen) {
        setHideDesktopForFooter(false);
        setHideMobileForFooter(false);
        const csEl = document.querySelector('.case-study-screen');
        if (csEl) {
          setShowHeaderCta(csEl.scrollTop > 80);
          return;
        }
      }

      // If Work page is open, check its container scroll
      if (activePage === 'work') {
        setHideDesktopForFooter(false);
        setHideMobileForFooter(false);
        const workEl = document.getElementById('work-page');
        if (workEl) {
          setShowHeaderCta(workEl.scrollTop > 80);
          return;
        }
      }

      // If About page is open, check its container scroll
      if (activePage === 'about') {
        setHideDesktopForFooter(false);
        setHideMobileForFooter(false);
        const aboutEl = document.getElementById('about-page');
        if (aboutEl) {
          setShowHeaderCta(aboutEl.scrollTop > 80);
          return;
        }
      }

      // On Home page, hide menu navbar once the snapshots/main curtain lifts into the Footer section
      const mainCurtain = document.querySelector('.site-main-curtain') || document.getElementById('snapshots');
      if (mainCurtain) {
        const curtainBottom = mainCurtain.getBoundingClientRect().bottom;
        setHideDesktopForFooter(curtainBottom <= 88);
        setHideMobileForFooter(curtainBottom <= window.innerHeight - 72);
      } else {
        setHideDesktopForFooter(false);
        setHideMobileForFooter(false);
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

    let rafId = null;
    const scheduleCheck = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        checkScroll();
      });
    };

    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    const csEl = document.querySelector('.case-study-screen');
    if (csEl) csEl.addEventListener('scroll', scheduleCheck, { passive: true });

    const workEl = document.getElementById('work-page');
    if (workEl) workEl.addEventListener('scroll', scheduleCheck, { passive: true });

    const aboutEl = document.getElementById('about-page');
    if (aboutEl) aboutEl.addEventListener('scroll', scheduleCheck, { passive: true });

    checkScroll();
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      if (csEl) csEl.removeEventListener('scroll', scheduleCheck);
      if (workEl) workEl.removeEventListener('scroll', scheduleCheck);
      if (aboutEl) aboutEl.removeEventListener('scroll', scheduleCheck);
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

  const renderNavIcon = (label, isActive, idPrefix = 'd') => {
    const sizeClass = idPrefix === 'm' ? 'w-[20px] h-[20px]' : 'w-[18px] h-[18px]';
    const baseClass = `${sizeClass} shrink-0 overflow-visible transition-all duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] ${
      isActive
        ? 'opacity-100 grayscale-0'
        : 'opacity-55 grayscale-[40%] group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:-rotate-6'
    }`;

    if (label === 'Home') {
      return (
        <svg
          key={isActive ? `home-active-${iconPulse}` : 'home-idle'}
          viewBox="0 0 24 24"
          fill="none"
          className={`${baseClass} ${isActive ? 'nav-icon-home-active' : ''}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${idPrefix}-nav-home-light`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#60A5FA" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-nav-home-deep`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="7.5" height="7.5" rx="2.4" fill={`url(#${idPrefix}-nav-home-light)`} stroke="#38BDF8" strokeWidth="1.2" className={isActive ? 'nav-icon-tile-1' : ''} />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="2.4" fill={`url(#${idPrefix}-nav-home-light)`} stroke="#38BDF8" strokeWidth="1.2" className={isActive ? 'nav-icon-tile-2' : ''} />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="2.4" fill={`url(#${idPrefix}-nav-home-deep)`} stroke="#1D4ED8" strokeWidth="1.2" className={isActive ? 'nav-icon-tile-3' : ''} />
          <path
            d="M17.25 13.2C17.6 15.3 18.7 16.4 20.8 16.75C18.7 17.1 17.6 18.2 17.25 20.3C16.9 18.2 15.8 17.1 13.7 16.75C15.8 16.4 16.9 15.3 17.25 13.2Z"
            fill={`url(#${idPrefix}-nav-home-deep)`}
            stroke="#1D4ED8"
            strokeWidth="1.1"
            strokeLinejoin="round"
            className={isActive ? 'nav-icon-sparkle-delay' : ''}
          />
        </svg>
      );
    }

    if (label === 'Case Study') {
      return (
        <svg
          key={isActive ? `cs-active-${iconPulse}` : 'cs-idle'}
          viewBox="0 0 24 24"
          fill="none"
          className={`${baseClass} ${isActive ? 'nav-icon-cs-active' : ''}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${idPrefix}-nav-cs-body`} x1="4" y1="20" x2="18" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#9333EA" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-nav-cs-cap`} x1="13" y1="4" x2="21" y2="11" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          {/* Chunky solid-purple rounded pencil silhouette */}
          <path
            d="M15.4 3.8C16.6 2.6 18.5 2.6 19.7 3.8L20.2 4.3C21.4 5.5 21.4 7.4 20.2 8.6L9.7 19.1C9.2 19.6 8.6 19.95 7.9 20.1L4.6 20.75C3.85 20.9 3.15 20.2 3.3 19.45L3.95 16.15C4.1 15.45 4.45 14.85 4.95 14.35L15.4 3.8Z"
            fill={`url(#${idPrefix}-nav-cs-body)`}
            stroke="#6D28D9"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          {/* Solid lighter-violet rounded eraser cap on top-right */}
          <path
            d="M15.4 3.8C16.6 2.6 18.5 2.6 19.7 3.8L20.2 4.3C21.4 5.5 21.4 7.4 20.2 8.6L16.7 12.1L11.9 7.3L15.4 3.8Z"
            fill={`url(#${idPrefix}-nav-cs-cap)`}
            stroke="#7C3AED"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          {/* Clean white diagonal inner pill cutout inside the purple shaft (leaves bottom-left tip solid purple) */}
          <path
            d="M13.2 9.4L7.7 14.9"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Top-left chubby pastel-purple 4-point sparkle */}
          <path
            d="M6.3 4.3C6.65 5.95 7.35 6.65 9 7C7.35 7.35 6.65 8.05 6.3 9.7C5.95 8.05 5.25 7.35 3.6 7C5.25 6.65 5.95 5.95 6.3 4.3Z"
            fill="#C084FC"
            stroke="#9333EA"
            strokeWidth="0.85"
            strokeLinejoin="round"
            className={isActive ? 'nav-icon-sparkle' : ''}
          />
          {/* Bottom-right small deeper-purple 4-point sparkle */}
          <path
            d="M14.7 16.9C14.95 17.95 15.45 18.45 16.5 18.7C15.45 18.95 14.95 19.45 14.7 20.5C14.45 19.45 13.95 18.95 12.9 18.7C13.95 18.45 14.45 17.95 14.7 16.9Z"
            fill="#9333EA"
            stroke="#7C3AED"
            strokeWidth="0.75"
            strokeLinejoin="round"
            className={isActive ? 'nav-icon-sparkle-delay' : ''}
          />
          {/* Bottom-right outer pastel-lavender 4-point sparkle */}
          <path
            d="M19.2 15.1C19.5 16.45 20.1 17.05 21.45 17.35C20.1 17.65 19.5 18.25 19.2 19.6C18.9 18.25 18.3 17.65 16.95 17.35C18.3 17.05 18.9 16.45 19.2 15.1Z"
            fill="#C4B5FD"
            stroke="#9333EA"
            strokeWidth="0.8"
            strokeLinejoin="round"
            className={isActive ? 'nav-icon-sparkle' : ''}
          />
        </svg>
      );
    }

    return (
      <svg
        key={isActive ? `about-active-${iconPulse}` : 'about-idle'}
        viewBox="0 0 24 24"
        fill="none"
        className={`${baseClass} ${isActive ? 'nav-icon-about-active' : ''}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${idPrefix}-nav-about-head`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="55%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <path
          d="M12.6 3C8.5 3 5.5 5.9 5.5 9.8C5.5 10.6 5.2 11.4 4.5 12.4L3.8 13.4C3.5 13.9 3.8 14.5 4.4 14.6L5.5 14.8V16.7C5.5 17.9 6.4 18.8 7.6 18.8H9.2V20.5C9.2 20.9 9.5 21.2 9.9 21.2H16.2C16.6 21.2 16.9 20.9 16.9 20.5V17.4C18.8 16 19.9 13.7 19.9 10.9C19.9 6.3 16.7 3 12.6 3Z"
          fill={`url(#${idPrefix}-nav-about-head)`}
          stroke="#D97706"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <circle cx="13.2" cy="10.4" r="4.1" fill="#FDE68A" fillOpacity="0.45" stroke="#FEF9C3" strokeWidth="0.9" className={isActive ? 'nav-icon-halo' : ''} />
        <path
          d="M13.2 7.5C13.5 9.1 14.3 9.9 15.9 10.2C14.3 10.5 13.5 11.3 13.2 12.9C12.9 11.3 12.1 10.5 10.5 10.2C12.1 9.9 12.9 9.1 13.2 7.5Z"
          fill="#FFFFFF"
          className={isActive ? 'nav-icon-sparkle' : ''}
        />
      </svg>
    );
  };

  const isHeaderHidden = isRandomWorkOpen || isCaseStudyOpen || hideDesktopForFooter;
  const isMobileNavHidden = isRandomWorkOpen || isCaseStudyOpen || hideMobileForFooter;

  return (
    <>
      <header
        ref={headerRef}
        id="main-header"
        aria-hidden={isHeaderHidden}
        className={`fixed left-0 w-full z-[100] pointer-events-none top-[20px] bg-transparent backdrop-blur-none border-none h-[40px] sm:h-[42px] lg:h-[42px] transition-[opacity,transform,visibility] duration-300 ease-out ${isHeaderHidden ? 'opacity-0 -translate-y-12 invisible [&_*]:!pointer-events-none' : 'opacity-100 translate-y-0 visible'
          }`}
      >
        <div className="w-full h-full px-5 sm:px-6 md:px-[30px] flex justify-between items-center relative pointer-events-none">
          <div className="flex flex-col leading-[1.3] text-left cursor-default z-10 pointer-events-auto">
            {/* Isolated clock component so 1s ticks never re-render Navbar */}
            <LagosClock isLightScreen={isLightScreen} />
          </div>

          {/* Clean Icon + Label Menu — Centered in Header, gains 2px outer container on scroll */}
          <div className="hidden lg:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20">
            <nav
              ref={pillNavRef}
              id="pill-nav-menu"
              className={`relative pointer-events-auto flex items-center p-[2px] gap-1.5 rounded-[18px] corner-apple border transition-[background-color,border-color,box-shadow] duration-200 ease-out ${showHeaderCta
                ? 'nav-scrolled-shell'
                : 'bg-transparent border-transparent shadow-none'
                }`}
            >
              {/* Apple-Style Fluid Sliding Active Pill Indicator */}
              <div
                ref={liquidPillRef}
                className="nav-active-btn corner-apple absolute top-[2px] bottom-[2px] pointer-events-none will-change-transform z-0"
                style={{ left: 0, width: 0, opacity: 0 }}
              />

              {navItems.map((item, index) => {
                const isActive = item.active;
                return (
                  <button
                    key={item.label}
                    ref={el => buttonRefs.current[index] = el}
                    onClick={() => { setIconPulse((n) => n + 1); item.onClick(); }}
                    className={`group relative z-10 inline-flex items-center gap-2 py-[8px] px-[9px] rounded-[16px] corner-apple text-[14px] transition-colors duration-200 cursor-pointer select-none leading-none bg-transparent border-0 active:scale-[0.98] ${isActive
                      ? 'text-[#111827] font-medium'
                      : 'text-[#8E8E93] hover:text-[#111827] font-medium'
                      }`}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {renderNavIcon(item.label, isActive, 'd')}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Desktop Right: Fluid Morph between Sound+Lamp (Hero) and Get in touch CTA (Scrolled) */}
          <div className="hidden lg:flex items-center justify-end z-10 pointer-events-auto relative w-[140px] h-[42px]">
            <div
              data-morphed={showHeaderCta ? 'true' : 'false'}
              className="header-morph-controls flex flex-col items-center gap-0 select-none absolute right-0 top-[5px]"
            >
              <HeroSoundButton />
              <div className="header-morph-lamp">
                <ProfileLampSwitch />
              </div>
            </div>

            <a
              href={CALCOM_URL}
              onClick={openCalcom}
              data-cal-link={CALCOM_LINK}
              data-cal-config='{"layout":"month_view","theme":"dark"}'
              target="_blank"
              rel="noopener noreferrer"
              data-morphed={showHeaderCta ? 'true' : 'false'}
              className="cta-tactile-btn header-morph-cta !absolute right-0 top-[3px]"
              data-cursor="link"
            >
              <span className="relative z-10">Get in touch</span>
            </a>
          </div>

          {/* Mobile Right: Fluid Morph between Sound+Lamp (Hero) and Get in touch CTA (Scrolled) */}
          <div className="flex lg:hidden items-center justify-end z-10 pointer-events-auto relative min-w-[104px] h-[40px]">
            <div
              data-morphed={showHeaderCta ? 'true' : 'false'}
              className="header-morph-controls flex flex-col items-center gap-0 select-none absolute right-0 top-[5px]"
            >
              <HeroSoundButton />
              <div className="header-morph-lamp">
                <ProfileLampSwitch />
              </div>
            </div>

            <a
              href={CALCOM_URL}
              onClick={openCalcom}
              data-cal-link={CALCOM_LINK}
              data-cal-config='{"layout":"month_view","theme":"dark"}'
              target="_blank"
              rel="noopener noreferrer"
              data-morphed={showHeaderCta ? 'true' : 'false'}
              className="cta-tactile-btn header-morph-cta !h-[34px] !px-[14px] !text-[12px] !absolute right-0 top-[3px]"
              data-cursor="link"
            >
              <span className="relative z-10">Get in touch</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Floating Pill Navbar (< lg) */}
      <div
        aria-hidden={isMobileNavHidden}
        className={`lg:hidden fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom,0px)+18px)] z-[100] flex items-center justify-center pointer-events-none transition-[opacity,transform,visibility] duration-300 ease-out ${isMobileNavHidden
          ? 'opacity-0 translate-y-12 invisible [&_*]:!pointer-events-none'
          : 'opacity-100 translate-y-0 visible'
          }`}
      >
        <nav
          id="mobile-pill-nav-menu"
          aria-label="Mobile Navigation"
          className="relative pointer-events-auto flex items-center p-[1px] bg-white/95 backdrop-blur-md border border-black/[0.06] rounded-[17px] corner-apple shadow-[0_8px_28px_rgba(0,0,0,0.10),0_1px_3px_rgba(0,0,0,0.05)] gap-[2px]"
        >
          {/* Apple-Style Fluid Sliding Active Pill Indicator (Mobile) */}
          <div
            ref={mobileLiquidPillRef}
            className="nav-active-btn corner-apple absolute top-[1px] bottom-[1px] pointer-events-none will-change-transform z-0"
            style={{ left: 0, width: 0, opacity: 0 }}
          />

          {navItems.map((item, index) => {
            const isActive = item.active;
            return (
              <button
                key={item.label}
                ref={el => mobileButtonRefs.current[index] = el}
                type="button"
                onClick={() => { setIconPulse((n) => n + 1); item.onClick(); }}
                className={`group relative z-10 inline-flex items-center gap-[6px] py-[9px] px-[9px] rounded-[16px] corner-apple text-[15px] transition-colors duration-200 cursor-pointer select-none leading-none bg-transparent border-0 active:scale-[0.98] ${isActive
                  ? 'text-[#111827] font-medium'
                  : 'text-[#8E8E93] hover:text-[#111827] font-medium'
                  }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {renderNavIcon(item.label, isActive, 'm')}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
