import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import heroAvatar from '../assets/hero-avatar-pure.webp';
import ProfileLampSwitch from './ProfileLampSwitch';
import { projectsData } from '../data/projectsData';
import { FLUID_SPRING_IN, FLUID_SPRING_OUT, FLUID_SPRING_CONTENT } from '../utils/physics';
import { openCalcom, CALCOM_URL, CALCOM_LINK } from '../utils/calcom';

export default function WorkPage({ isOpen, onClose, onOpenPage, onSelectCaseStudy, onSelectRandomWork }) {
  const containerRef = useRef(null);
  const avatarTargetRef = useRef(null);
  const [isRendered, setIsRendered] = useState(isOpen);
  const isRenderedRef = useRef(isOpen);

  useEffect(() => {
    // If initial intro is still loading, stage the target avatar and content
    if (!window.__hasIntroLoaded && isOpen) {
      if (avatarTargetRef.current) gsap.set(avatarTargetRef.current, { opacity: 0 });
      const textCta = document.getElementById('work-hero-text-cta');
      if (textCta) gsap.set(textCta, { opacity: 0, y: 24 });
      const cards = containerRef.current?.querySelectorAll('.grid > *');
      if (cards?.length) gsap.set(cards, { opacity: 0, y: 35 });
    }
  }, [isOpen]);

  // Keep rendered state synced with isOpen
  useLayoutEffect(() => {
    if (isOpen) {
      isRenderedRef.current = true;
      setIsRendered(true);
    }
  }, [isOpen]);

  // Fluid Physics-Based Spring Screen Transition Animation
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (isOpen) {
      el.scrollTo({ top: 0, behavior: 'instant' });
      // On initial page reload, Preloader handles the entrance flight and curtain dissolve
      if (!window.__hasIntroLoaded) {
        gsap.set(el, { scale: 1, opacity: 1, y: 0 });
        return;
      }

      gsap.killTweensOf(el);
      // Fluid Physics-Based Spring Screen In
      gsap.fromTo(
        el,
        { y: 36, scale: 0.965, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.76,
          ease: FLUID_SPRING_IN,
          transformOrigin: 'center 35%',
          onComplete: () => {
            gsap.set(el, { clearProps: 'transform' });
          }
        }
      );

      const introFade = el.querySelectorAll('.intro-fade');
      if (introFade.length > 0) {
        gsap.killTweensOf(introFade);
        gsap.fromTo(
          introFade,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.68, delay: 0.1, stagger: 0.05, ease: FLUID_SPRING_CONTENT }
        );
      }

      const childElements = el.querySelectorAll('.grid > *');
      if (childElements.length > 0) {
        gsap.killTweensOf(childElements);
        gsap.fromTo(
          childElements,
          { y: 32, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.72,
            delay: 0.16,
            stagger: 0.045,
            ease: FLUID_SPRING_CONTENT,
            clearProps: 'transform',
          }
        );
      }
    } else if (isRenderedRef.current) {
      gsap.killTweensOf(el);
      // Fluid Physics-Based Spring Screen Out
      gsap.to(el, {
        y: 24,
        scale: 0.965,
        opacity: 0,
        duration: 0.42,
        ease: FLUID_SPRING_OUT,
        transformOrigin: 'center 35%',
        onComplete: () => {
          isRenderedRef.current = false;
          setIsRendered(false);
        },
      });
    }
  }, [isOpen]);

  if (!isOpen && !isRendered) return null;

  return (
    <div
      ref={containerRef}
      id="work-page"
      data-lenis-prevent
      className="fixed inset-0 w-full h-full bg-[#FFFFFF] z-50 overflow-y-auto flex flex-col justify-start text-charcoal font-sans"
    >
      <div className="w-full flex flex-col gap-12 md:gap-16 pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-24 sm:pb-32">

        {/* HERO SECTION: Home Page Screen Hero */}
        <div className="flex flex-col items-center justify-center w-full mx-auto px-5 sm:px-6 md:px-[40px] pt-0 pb-6 md:pb-10">
          <div className="w-full max-w-[567px] text-left mx-auto">
            {/* About Row with Profile Image tightly beside text */}
            <div
              id="work-about"
              className="intro-fade flex flex-row items-start justify-start z-10 gap-3.5 sm:gap-4 md:gap-5 text-left w-full"
            >
              {/* Hero Profile Image beside the hero text */}
              <div id="work-target-avatar" ref={avatarTargetRef} className="shrink-0 pt-1 flex flex-col items-center">
                <img
                  src={heroAvatar}
                  alt="Moses Obadeyi Portrait"
                  width="36"
                  height="36"
                  loading="eager"
                  className="w-[36px] h-[36px] rounded-[10px] corner-apple object-cover shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:scale-105 cursor-pointer"
                  style={{ width: '36px', height: '36px', borderRadius: '10px' }}
                  fetchPriority="high"
                  decoding="async"
                />
                <ProfileLampSwitch />
              </div>

              {/* Left-aligned Case Studies Texts + CTA Button */}
              <div
                id="work-hero-text-cta"
                className="flex flex-col items-start gap-3 sm:gap-3.5 text-left w-full max-w-[501px] flex-1 min-w-0"
              >
              <div className="flex flex-col items-start gap-3 sm:gap-3.5 w-full text-left">
                <div className="flex flex-col items-start gap-0 w-full">
                  <p
                    className="text-[16px] text-black font-bold leading-[1.65] tracking-normal text-pretty text-left"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                  >
                    Selected Case Studies & Production Works.
                  </p>

                  <p
                    className="text-[16px] text-[#4B5563] font-normal leading-[1.65] tracking-normal text-pretty text-left"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                  >
                    A showcase of thoughtfully crafted digital products and systems engineered to solve complex user problems and deliver measurable business impact.
                  </p>
                </div>

                <p
                  className="text-[16px] text-[#4B5563] font-normal leading-[1.65] tracking-normal text-pretty text-left"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                >
                  Spanning product strategy, design systems, and end-to-end interface architecture across web and mobile.
                </p>
              </div>

              {/* New CTA Button matching Homepage Hero */}
              <div className="pt-1 flex items-center justify-start gap-2.5 overflow-visible">
                <a
                  href={CALCOM_URL}
                  onClick={openCalcom}
                  data-cal-link={CALCOM_LINK}
                  data-cal-config='{"layout":"month_view","theme":"dark"}'
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative h-[40px] px-[16px] rounded-full inline-flex items-center justify-center bg-[#0012ff] text-white font-semibold text-[13px] shadow-[0_2px_10px_rgba(0,18,255,0.25),0_1px_3px_rgba(0,0,0,0.08)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-200 cursor-pointer active:scale-[0.98]"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  data-cursor="link"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/[0.1] pointer-events-none" />
                  <span className="relative z-10">Get in touch</span>
                </a>

                {/* Social Icon Buttons: Twitter/X, GitHub, LinkedIn */}
                <div className="flex items-center gap-1.5">
                  <a
                    href="https://x.com/Moses_Obadeyi"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter / X"
                    data-cursor="link"
                    className="group relative h-[40px] w-[40px] rounded-full inline-flex items-center justify-center bg-[#ECEEF2] text-[#111827] hover:scale-[1.06] active:scale-95 transition-all duration-200 cursor-pointer select-none"
                  >
                    <span
                      className="social-tooltip pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 rounded-[8px] corner-apple text-[11px] font-medium leading-none whitespace-nowrap opacity-0 -translate-y-1 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out z-30"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Twitter / X
                    </span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  <a
                    href="https://github.com/Moses-Obadeyi"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    data-cursor="link"
                    className="group relative h-[40px] w-[40px] rounded-full inline-flex items-center justify-center bg-[#ECEEF2] text-[#111827] hover:scale-[1.06] active:scale-95 transition-all duration-200 cursor-pointer select-none"
                  >
                    <span
                      className="social-tooltip pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 rounded-[8px] corner-apple text-[11px] font-medium leading-none whitespace-nowrap opacity-0 -translate-y-1 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out z-30"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      GitHub
                    </span>
                    <svg width="16.5" height="16.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                    </svg>
                  </a>

                  <a
                    href="https://linkedin.com/in/moses-obadeyi"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    data-cursor="link"
                    className="group relative h-[40px] w-[40px] rounded-full inline-flex items-center justify-center bg-[#ECEEF2] text-[#111827] hover:scale-[1.06] active:scale-95 transition-all duration-200 cursor-pointer select-none"
                  >
                    <span
                      className="social-tooltip pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2.5 py-1.5 rounded-[8px] corner-apple text-[11px] font-medium leading-none whitespace-nowrap opacity-0 -translate-y-1 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-200 ease-out z-30"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      LinkedIn
                    </span>
                    <svg width="15.5" height="15.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* PROJECTS SECTION GRID (aaezekiel.co Lab-inspired Case Studies Grid) */}
        <div className="w-full px-5 sm:px-6 md:px-[30px] pb-16 flex flex-col gap-6">
          {/* 2-Column Grid keeping 501px card width with 10px gap */}
          <div className="w-full max-w-[1012px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
            {projectsData.map((project) => (
              <div
                key={project.id}
                onClick={() => onSelectCaseStudy && onSelectCaseStudy(project)}
                className="card-60fps group relative flex flex-col pt-[10px] px-[10px] pb-0 cursor-pointer select-none rounded-[26px] corner-apple"
                data-cursor="view"
              >
                {/* Inner Rounded Project Image Panel */}
                <div className="w-full aspect-[4/3] overflow-hidden relative rounded-[20px] corner-apple bg-[#FFFFFF]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* 60fps.design Bottom Title Row — vertically centered with equal 16px top & bottom padding */}
                <div
                  className="flex items-center px-[8px] py-[16px] w-full overflow-hidden text-left"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <span className="card-60fps-title text-[14px] font-medium leading-[1.35] truncate transition-transform duration-200 ease-out group-hover:translate-x-1">
                    {project.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
