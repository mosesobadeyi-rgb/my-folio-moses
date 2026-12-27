import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import heroAvatar from '../assets/hero-avatar-pure.webp';
import ProfileLampSwitch from './ProfileLampSwitch';
import { projectsData } from '../data/projectsData';
import { FLUID_SPRING_IN, FLUID_SPRING_OUT, FLUID_SPRING_CONTENT } from '../utils/physics';
import { openCalcom, CALCOM_URL, CALCOM_LINK } from '../utils/calcom';

const WORK_BRAND_META = {
  altruiso: {
    icon: '/clients/altruiso-16.svg',
    category: 'Website · Branding · FinTech',
    brandColor: '#0276E8',
    invertOnHover: true,
    summary: 'Institutional web presence uniting Altruiso Investments and Altruiso Strategies under one calm, enduring visual system.',
  },
  swingtradefx: {
    icon: '/clients/swingtradefx-16.svg',
    category: 'Fintech · Edtech · Web',
    brandColor: 'linear-gradient(135deg, #0246FF 0%, #59DAFC 100%)',
    invertOnHover: true,
    summary: 'Dark-mode conversion experience guiding retail traders from emotional guesswork into a disciplined five-pillar blueprint.',
  },
  cromur: {
    icon: '/clients/cromur-16.svg',
    category: 'B2C SaaS · Marketplace',
    brandColor: '#8E4EC6',
    invertOnHover: true,
    summary: 'Dual-theme digital asset marketplace featuring AI Verdict product evaluation, trust badges, and split-screen checkout.',
  },
  vangoq: {
    icon: '/clients/vangoq-16.svg',
    category: 'Generative AI · Creative Tools',
    brandColor: '#4141FF',
    invertOnHover: true,
    summary: 'All-in-one generative creative suite uniting Explore, Image Generation, Remaster, Sketch, and non-destructive Editor.',
  },
};

export default function WorkPage({ isOpen, onClose, onOpenPage, onSelectCaseStudy }) {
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
      const rows = containerRef.current?.querySelectorAll('.work-list-row');
      if (rows?.length) gsap.set(rows, { opacity: 0, y: 20 });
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
      // Lightweight GPU-composited screen entrance (no full-page scale rasterization)
      gsap.fromTo(
        el,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          ease: 'power3.out',
          onComplete: () => {
            gsap.set(el, { clearProps: 'transform' });
          }
        }
      );

      const childElements = el.querySelectorAll('.work-list-row');
      if (childElements.length > 0) {
        gsap.killTweensOf(childElements);
        gsap.fromTo(
          childElements,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.44,
            delay: 0.08,
            stagger: 0.04,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }
    } else if (isRenderedRef.current) {
      gsap.killTweensOf(el);
      gsap.to(el, {
        y: 14,
        opacity: 0,
        duration: 0.24,
        ease: 'power2.in',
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
          <div className="w-full max-w-[624px] text-left mx-auto">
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

              {/* Left-aligned Case Studies Texts + CTA Button (matching Home Hero style) */}
              <div
                id="work-hero-text-cta"
                className="flex flex-col items-start gap-[18px] text-left w-full max-w-[551px] flex-1 min-w-0"
              >
              <div className="flex flex-col items-start gap-[14px] w-full text-left">
                <h1
                  className="flex flex-col items-start gap-2 w-full text-left m-0 font-normal"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <span className="text-[15px] text-[#4B5563] font-medium leading-[1.5] tracking-[-0.01em]">
                    Selected Works.
                  </span>

                  <span className="text-[24px] sm:text-[28px] font-normal leading-[1.22] tracking-[-0.028em] text-left">
                    <span className="text-black">Case studies &amp; production works,</span>{' '}
                    <span className="text-[#8E8E93]">
                      crafted to solve complex product problems with measurable impact.
                    </span>
                  </span>
                </h1>

                <p
                  className="max-w-[506px] text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Spanning product strategy, design systems, and end-to-end interface architecture across web and mobile.
                </p>
              </div>

              {/* New CTA Button matching Homepage Hero */}
              <div className="pt-1 flex items-center justify-start gap-3.5 overflow-visible">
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

                {/* Social Icon Buttons: Twitter/X, GitHub, LinkedIn */}
                <div className="flex items-center gap-3">
                  <a
                    href="https://x.com/Moses_Obadeyi"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter / X"
                    data-cursor="link"
                    className="group sticker-icon-btn sticker-social-x"
                  >
                    <span
                      className="social-tooltip pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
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
                    className="group sticker-icon-btn sticker-social-github"
                  >
                    <span
                      className="social-tooltip pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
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
                    className="group sticker-icon-btn sticker-social-linkedin"
                  >
                    <span
                      className="social-tooltip pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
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

        {/* CASE STUDIES LIST — Full-bleed horizontal 1-row scroll on mobile, 4-col grid on desktop */}
        <div className="w-full px-0 lg:px-[40px] pb-16">
          <div className="w-full lg:max-w-[1160px] mx-auto">
            <ul
              className="relative w-full flex flex-nowrap overflow-x-auto snap-x snap-mandatory scroll-pl-5 sm:scroll-pl-6 gap-4 py-3 px-5 sm:px-6 md:px-[40px] lg:px-0 lg:py-0 lg:overflow-visible lg:grid lg:grid-cols-4 items-stretch m-0 list-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              style={{ fontFamily: "'Inter', sans-serif", WebkitOverflowScrolling: 'touch' }}
            >
              {projectsData.map((project) => {
                const meta = WORK_BRAND_META[project.slug] || {};

                return (
                  <li
                    key={project.id}
                    className="work-list-row relative list-none flex shrink-0 w-[268px] sm:w-[284px] lg:w-auto lg:shrink snap-start"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy && onSelectCaseStudy(project)}
                      data-cursor="link"
                      style={{
                        background: meta.brandColor || '#0a6cff',
                        fontFamily: "'Inter', sans-serif",
                      }}
                      className="work-sticker-row group/row relative z-10 w-full h-full min-h-[315px] sm:min-h-[347px] flex flex-col justify-between gap-[52px] p-5 text-left cursor-pointer border-0"
                    >
                      {/* Top Content: Brand Icon, Title, Category & Details */}
                      <div className="flex flex-col gap-3.5 w-full text-left transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover/row:translate-x-[2px]">
                        {meta.icon && (
                          <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center">
                            <img
                              src={meta.icon}
                              alt={project.title}
                              width="20"
                              height="20"
                              className={`w-[20px] h-[20px] object-contain opacity-100 ${
                                meta.invertOnHover ? 'work-sticker-invert' : ''
                              }`}
                              loading="lazy"
                            />
                          </span>
                        )}

                        <div className="flex flex-col gap-1.5 min-w-0 text-left">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[15.5px] leading-[1.35] font-medium !text-white">
                              {project.title}
                            </span>
                            <span className="text-[12px] leading-[1.35] font-normal !text-white/75">
                              {meta.category || project.category}
                            </span>
                          </div>
                          {meta.summary && (
                            <p className="text-[13px] leading-[1.55] !text-white/85 font-normal text-pretty mt-1 m-0">
                              {meta.summary}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Bottom Row: Year & Arrow */}
                      <div
                        className="flex items-center justify-between gap-3 w-full pt-[36px] !text-white"
                        aria-hidden="true"
                      >
                        <span className="text-[12.5px] tabular-nums !text-white/85">
                          {project.year}
                        </span>
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="transition-transform duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1)] group-hover/row:translate-x-1"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
