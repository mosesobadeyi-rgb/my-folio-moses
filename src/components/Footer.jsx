import { useState, useEffect, useRef, memo } from 'react';
import gsap from 'gsap';
import { openCalcom, CALCOM_URL, CALCOM_LINK } from '../utils/calcom';

const FooterClock = memo(function FooterClock() {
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
        const date = new Date();
        const hrs = String(date.getHours()).padStart(2, '0');
        const mins = String(date.getMinutes()).padStart(2, '0');
        const secs = String(date.getSeconds()).padStart(2, '0');
        setCurrentTime(`${hrs}:${mins}:${secs}`);
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return <span>Lagos (GMT+1) {currentTime || '19:00:00'}</span>;
});

export default function Footer({ onOpenPage, isOccluded = false, className = '' }) {
  const footerRef = useRef(null);
  const trioRef = useRef(null);
  const homeIconRef = useRef(null);
  const csIconRef = useRef(null);
  const aboutIconRef = useRef(null);
  const tlRef = useRef(null);

  // Looping expressive character animation for the 3 navbar icons — paused when hidden/occluded
  useEffect(() => {
    const trio = trioRef.current;
    const homeEl = homeIconRef.current;
    const csEl = csIconRef.current;
    const aboutEl = aboutIconRef.current;
    if (!trio || !homeEl || !csEl || !aboutEl) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const homeTiles = homeEl.querySelectorAll('.ftr-home-tile');
    const homeSparkle = homeEl.querySelector('.ftr-home-sparkle');
    const csSparkles = csEl.querySelectorAll('.ftr-cs-sparkle');
    const aboutHalo = aboutEl.querySelector('.ftr-about-halo');
    const aboutSparkle = aboutEl.querySelector('.ftr-about-sparkle');

    const ctx = gsap.context(() => {
      gsap.set([homeEl, csEl, aboutEl], { transformOrigin: '50% 65%' });
      gsap.set([homeTiles, homeSparkle, csSparkles, aboutHalo, aboutSparkle], {
        transformBox: 'fill-box',
        transformOrigin: '50% 50%',
      });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.9, paused: true });
      tlRef.current = tl;

      // 1. Home Icon — squash anticipation, hop, tile wave & sparkle spin back to 0
      tl.to(homeEl, { scaleX: 1.14, scaleY: 0.86, y: 3, duration: 0.12, ease: 'power2.in' }, 0.2)
        .to(homeEl, { scaleX: 0.92, scaleY: 1.13, y: -10, rotation: -9, duration: 0.18, ease: 'power2.out' }, 0.32)
        .to(homeEl, { scaleX: 1, scaleY: 1, y: 0, rotation: 0, duration: 0.42, ease: 'elastic.out(1.15, 0.5)' }, 0.5)
        .to(homeTiles, { scale: 1.16, duration: 0.14, stagger: 0.045, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.32)
        .to(homeSparkle, { rotation: 180, scale: 1.38, duration: 0.24, ease: 'back.out(2)' }, 0.34)
        .to(homeSparkle, { rotation: 0, scale: 1, duration: 0.28, ease: 'power2.inOut' }, 0.6);

      // 2. Case Study Pencil — lean back, diagonal write-scribble & sparkle twinkle
      tl.to(csEl, { rotation: -13, y: 3, scale: 0.95, duration: 0.12, ease: 'power2.in' }, 0.85)
        .to(csEl, { x: -4, y: -8, rotation: 11, scale: 1.1, duration: 0.13, ease: 'power2.out' }, 0.97)
        .to(csEl, { x: 4, y: -3, rotation: -9, duration: 0.11, ease: 'power1.inOut' }, 1.1)
        .to(csEl, { x: -2, y: -7, rotation: 7, duration: 0.11, ease: 'power1.inOut' }, 1.21)
        .to(csEl, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.4, ease: 'elastic.out(1.1, 0.55)' }, 1.32)
        .to(csSparkles, { scale: 1.4, rotation: 90, duration: 0.18, stagger: 0.055, yoyo: true, repeat: 1, ease: 'back.out(2)' }, 0.99);

      // 3. About Idea-Head — squash, eureka hop, glowing halo & inner star burst back to 0
      tl.to(aboutEl, { scaleX: 1.14, scaleY: 0.86, y: 3, duration: 0.12, ease: 'power2.in' }, 1.55)
        .to(aboutEl, { scaleX: 0.92, scaleY: 1.14, y: -11, rotation: 8, duration: 0.18, ease: 'power2.out' }, 1.67)
        .to(aboutEl, { scaleX: 1, scaleY: 1, y: 0, rotation: 0, duration: 0.42, ease: 'elastic.out(1.15, 0.5)' }, 1.85)
        .to(aboutHalo, { scale: 1.26, opacity: 0.95, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, 1.69)
        .to(aboutSparkle, { rotation: 180, scale: 1.38, duration: 0.24, ease: 'back.out(2.2)' }, 1.69)
        .to(aboutSparkle, { rotation: 0, scale: 1, duration: 0.28, ease: 'power2.inOut' }, 1.95);
    }, trioRef);

    return () => {
      tlRef.current = null;
      ctx.revert();
    };
  }, []);

  // Only play the footer icon loop when the curtain has actually revealed the footer and no overlay is open
  useEffect(() => {
    const syncPlayState = () => {
      const tl = tlRef.current;
      if (!tl) return;
      if (isOccluded) {
        tl.pause();
        return;
      }
      const mainCurtain = document.querySelector('.site-main-curtain');
      const isRevealed = mainCurtain
        ? mainCurtain.getBoundingClientRect().bottom < window.innerHeight - 40
        : true;
      if (isRevealed) tl.play();
      else tl.pause();
    };

    let rafId = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        syncPlayState();
      });
    };

    syncPlayState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isOccluded]);

  const handleLinkClick = (selector, pageName) => {
    if (onOpenPage && pageName !== undefined) {
      onOpenPage(pageName);
    }
    const element = document.querySelector(selector);
    if (element) {
      setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 300);
    } else if (selector === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const socials = [
    { name: 'Twitter / X', url: 'https://x.com/Moses_Obadeyi' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/moses-obadeyi' },
    { name: 'Dribbble', url: 'https://dribbble.com/moses_obadeyi' },
  ];

  return (
    <footer
      className={`w-full bg-[#FFFFFF] text-charcoal font-sans flex flex-col justify-between overflow-hidden ${className}`}
      style={{ minHeight: '100dvh' }}
    >
      <div className="max-w-[90rem] w-full mx-auto px-5 sm:px-6 md:px-12 pt-16 sm:pt-20 pb-4 sm:pb-6 flex-1 flex flex-col items-center justify-between text-center">

        {/* Central Content Cluster: Animated 3 Icons -> Email -> Body Text -> Socials -> CTA -> Copyright */}
        <div className="flex flex-col items-center w-full max-w-xl mx-auto my-auto">
          {/* Animated Trio of Navbar Icons — 26px gap to email */}
          <div
            ref={trioRef}
            onClick={() => handleLinkClick('#home', null)}
            className="flex items-center justify-center gap-4 sm:gap-5 cursor-pointer group mb-[26px] select-none"
            title="Moses Obadeyi — Back to top"
            data-cursor="link"
          >
            {/* 1. Home Icon */}
            <div ref={homeIconRef} className="w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] flex items-center justify-center will-change-transform">
              <svg viewBox="0 0 24 24" fill="none" className="w-full h-full overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id="ftr-nav-home-light" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#BAE6FD" />
                    <stop offset="100%" stopColor="#60A5FA" />
                  </linearGradient>
                  <linearGradient id="ftr-nav-home-deep" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#1D4ED8" />
                  </linearGradient>
                </defs>
                <rect x="3" y="3" width="7.5" height="7.5" rx="2.4" fill="url(#ftr-nav-home-light)" stroke="#38BDF8" strokeWidth="1.2" className="ftr-home-tile" />
                <rect x="13.5" y="3" width="7.5" height="7.5" rx="2.4" fill="url(#ftr-nav-home-light)" stroke="#38BDF8" strokeWidth="1.2" className="ftr-home-tile" />
                <rect x="3" y="13.5" width="7.5" height="7.5" rx="2.4" fill="url(#ftr-nav-home-deep)" stroke="#1D4ED8" strokeWidth="1.2" className="ftr-home-tile" />
                <path
                  d="M17.25 13.2C17.6 15.3 18.7 16.4 20.8 16.75C18.7 17.1 17.6 18.2 17.25 20.3C16.9 18.2 15.8 17.1 13.7 16.75C15.8 16.4 16.9 15.3 17.25 13.2Z"
                  fill="url(#ftr-nav-home-deep)"
                  stroke="#1D4ED8"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                  className="ftr-home-sparkle"
                />
              </svg>
            </div>

            {/* 2. Case Study Icon */}
            <div ref={csIconRef} className="w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] flex items-center justify-center will-change-transform">
              <svg viewBox="0 0 24 24" fill="none" className="w-full h-full overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id="ftr-nav-cs-body" x1="4" y1="20" x2="18" y2="6" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#9333EA" />
                  </linearGradient>
                  <linearGradient id="ftr-nav-cs-cap" x1="13" y1="4" x2="21" y2="11" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                <path
                  d="M15.4 3.8C16.6 2.6 18.5 2.6 19.7 3.8L20.2 4.3C21.4 5.5 21.4 7.4 20.2 8.6L9.7 19.1C9.2 19.6 8.6 19.95 7.9 20.1L4.6 20.75C3.85 20.9 3.15 20.2 3.3 19.45L3.95 16.15C4.1 15.45 4.45 14.85 4.95 14.35L15.4 3.8Z"
                  fill="url(#ftr-nav-cs-body)"
                  stroke="#6D28D9"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.4 3.8C16.6 2.6 18.5 2.6 19.7 3.8L20.2 4.3C21.4 5.5 21.4 7.4 20.2 8.6L16.7 12.1L11.9 7.3L15.4 3.8Z"
                  fill="url(#ftr-nav-cs-cap)"
                  stroke="#7C3AED"
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                <path d="M13.2 9.4L7.7 14.9" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
                <path
                  d="M6.3 4.3C6.65 5.95 7.35 6.65 9 7C7.35 7.35 6.65 8.05 6.3 9.7C5.95 8.05 5.25 7.35 3.6 7C5.25 6.65 5.95 5.95 6.3 4.3Z"
                  fill="#C084FC"
                  stroke="#9333EA"
                  strokeWidth="0.85"
                  strokeLinejoin="round"
                  className="ftr-cs-sparkle"
                />
                <path
                  d="M14.7 16.9C14.95 17.95 15.45 18.45 16.5 18.7C15.45 18.95 14.95 19.45 14.7 20.5C14.45 19.45 13.95 18.95 12.9 18.7C13.95 18.45 14.45 17.95 14.7 16.9Z"
                  fill="#9333EA"
                  stroke="#7C3AED"
                  strokeWidth="0.75"
                  strokeLinejoin="round"
                  className="ftr-cs-sparkle"
                />
                <path
                  d="M19.2 15.1C19.5 16.45 20.1 17.05 21.45 17.35C20.1 17.65 19.5 18.25 19.2 19.6C18.9 18.25 18.3 17.65 16.95 17.35C18.3 17.05 18.9 16.45 19.2 15.1Z"
                  fill="#C4B5FD"
                  stroke="#9333EA"
                  strokeWidth="0.8"
                  strokeLinejoin="round"
                  className="ftr-cs-sparkle"
                />
              </svg>
            </div>

            {/* 3. About Icon */}
            <div ref={aboutIconRef} className="w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] flex items-center justify-center will-change-transform">
              <svg viewBox="0 0 24 24" fill="none" className="w-full h-full overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id="ftr-nav-about-head" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FDE047" />
                    <stop offset="55%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
                <path
                  d="M12.6 3C8.5 3 5.5 5.9 5.5 9.8C5.5 10.6 5.2 11.4 4.5 12.4L3.8 13.4C3.5 13.9 3.8 14.5 4.4 14.6L5.5 14.8V16.7C5.5 17.9 6.4 18.8 7.6 18.8H9.2V20.5C9.2 20.9 9.5 21.2 9.9 21.2H16.2C16.6 21.2 16.9 20.9 16.9 20.5V17.4C18.8 16 19.9 13.7 19.9 10.9C19.9 6.3 16.7 3 12.6 3Z"
                  fill="url(#ftr-nav-about-head)"
                  stroke="#D97706"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <circle cx="13.2" cy="10.4" r="4.1" fill="#FDE68A" fillOpacity="0.45" stroke="#FEF9C3" strokeWidth="0.9" className="ftr-about-halo" />
                <path
                  d="M13.2 7.5C13.5 9.1 14.3 9.9 15.9 10.2C14.3 10.5 13.5 11.3 13.2 12.9C12.9 11.3 12.1 10.5 10.5 10.2C12.1 9.9 12.9 9.1 13.2 7.5Z"
                  fill="#FFFFFF"
                  className="ftr-about-sparkle"
                />
              </svg>
            </div>
          </div>

          {/* Primary Email & Body Statement Group — 16px gap within, 40px gap below */}
          <div className="flex flex-col items-center gap-[16px] mb-[40px]">
            <div>
              <a
                href="mailto:Mosesobadeyi@gmail.com"
                className="font-sans font-medium text-[26px] sm:text-[32px] md:text-[36px] text-black underline underline-offset-[8px] decoration-1 hover:text-[#0012ff] hover:decoration-[#0012ff] transition-all cursor-pointer tracking-[-0.025em]"
                style={{ fontFamily: "'Inter', sans-serif" }}
                title="Send Email"
              >
                Mosesobadeyi@gmail.com
              </a>
            </div>

            <p
              className="text-[#4B5563] text-[13px] sm:text-[14px] font-medium leading-relaxed px-4 m-0"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              As a Product Engineer, I bridge user experience, interface design, and frontend engineering, guiding digital products from early discovery and prototyping all the way to production-ready execution.
            </p>
          </div>

          {/* Social Links, CTA Button & Copyright Group — 20px spacing gap */}
          <div className="flex flex-col items-center gap-[20px] w-full">
            {/* Social Links */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-9 gap-y-1.5 max-w-3xl mx-auto">
              {socials.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-xs sm:text-sm md:text-[14px] text-[#1E2024] hover:text-[#0012ff] transition-colors select-none"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {soc.name}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="flex justify-center items-center">
              <a
                href={CALCOM_URL}
                onClick={openCalcom}
                data-cal-link={CALCOM_LINK}
                data-cal-config='{"layout":"month_view","theme":"dark"}'
                target="_blank"
                rel="noopener noreferrer"
                className="cta-tactile-btn"
                data-cursor="link"
              >
                <span className="relative z-10">Get in touch</span>
              </a>
            </div>

            {/* Copyright & Timezone Line */}
            <div className="text-xs text-[#9CA3AF] flex flex-wrap items-center justify-center gap-2">
              <span>© 2026. Made with love and purpose by Moses Obadeyi.</span>
              <span>•</span>
              <FooterClock />
            </div>
          </div>
        </div>

        {/* Giant Brand Name at Bottom */}
        <div
          onClick={() => handleLinkClick('#home', null)}
          className="w-full text-center overflow-hidden cursor-pointer select-none pt-2 transition-colors duration-300 hover:text-[#0012ff]"
          title="Scroll to Top"
        >
          <h2
            className="font-sans font-medium leading-[0.88] tracking-[-0.04em] text-black text-center whitespace-nowrap select-none uppercase"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(42px, 11.4vw, 172px)',
              fontWeight: 500,
            }}
          >
            MOSES OBADEYI
          </h2>
        </div>

      </div>
    </footer>
  );
}
