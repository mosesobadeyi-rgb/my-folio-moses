import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { FLUID_SPRING_IN, FLUID_SPRING_OUT, FLUID_SPRING_CONTENT } from '../utils/physics';
import AboutProcessSketch from './AboutProcessSketches';

const SELECTED_CONTRIBUTIONS = [
  {
    name: 'Altruiso',
    icon: '/clients/altruiso-16.svg',
    category: 'Website · Branding · FinTech',
    brandColor: '#0276E8',
    invertOnHover: true,
    url: 'https://altruiso.com',
    summary: 'Designed the institutional web presence and dual-platform architecture for Altruiso Investments and Altruiso Strategies.',
  },
  {
    name: 'Smokeyhut Delight',
    icon: '/clients/smokeyhut-16.svg',
    category: 'Food & Delivery · E-Commerce',
    brandColor: '#C0201F',
    invertOnHover: true,
    url: 'https://smokeyhutdelight.com',
    summary: 'Designed the online ordering experience, menu discovery, and same-day delivery storefront for Lagos firewood-grilled food brand Smokeyhut Delight.',
  },
  {
    name: 'swingtradefxacademy',
    icon: '/clients/swingtradefx-16.svg',
    category: 'Fintech · Edtech · Dashboard',
    brandColor: 'linear-gradient(135deg, #0246FF 0%, #59DAFC 100%)',
    invertOnHover: true,
    url: 'https://swingtradefxacademy.com',
    summary: 'Crafted the student learning portal, trading blueprints, and structured curriculum interface for retail forex traders.',
  },
  {
    name: 'Academun',
    icon: '/clients/academun-16.svg',
    category: 'EdTech · SaaS',
    brandColor: 'linear-gradient(135deg, #4BB5FA 0%, #0A4FFF 52%, #0B2DCD 100%)',
    invertOnHover: true,
    url: 'https://academun.com',
    summary: 'Designed the responsive online learning experience, course discovery flows, and classroom ergonomics across web and mobile.',
  },
  {
    name: 'Cromur',
    icon: '/clients/cromur-16.svg',
    category: 'B2C SaaS · Marketplace',
    brandColor: '#8E4EC6',
    invertOnHover: true,
    url: 'https://cromur.com',
    summary: 'Architected the light and dark mode digital marketplace, AI Verdict product evaluation page, and split-screen checkout.',
  },
  {
    name: 'Sphere',
    icon: '/clients/sphere-16.svg',
    category: 'Logistics · Mobility · Marketplace',
    brandColor: '#1F4DA5',
    invertOnHover: true,
    url: 'https://sphere.ng',
    summary: 'Designed the on-demand truck, van, and bulk-move logistics platform with user-proposed pricing and driver bidding across Nigeria.',
  },
  {
    name: 'Caliber',
    icon: '/clients/caliber-16.svg',
    category: 'AIO SEO · SaaS · Analytics',
    brandColor: '#0088FF',
    invertOnHover: false,
    summary: 'Designed the all-in-one SEO and search intelligence platform, structuring keyword analytics, site audits, and growth dashboards.',
  },
  {
    name: 'Vangoq',
    icon: '/clients/vangoq-16.svg',
    category: 'Generative AI · Creative Tools',
    brandColor: '#4141FF',
    invertOnHover: true,
    summary: 'Led UX across the Explore feed and four AI creative studios covering Image Generation, Remaster, Sketch, and Editor.',
  },
  {
    name: 'Vowl',
    icon: '/clients/vowl-16.svg',
    category: 'EdTech · Gamified Learning',
    brandColor: '#20C997',
    invertOnHover: true,
    summary: 'Designed a gamified EdTech platform for high school students to complete class-based subjects and courses, unlock quizzes, and challenge peers online.',
  },
  {
    name: 'MarketingMonster',
    icon: '/clients/mm-16.svg',
    category: 'SEO Tools · Subscriptions · SaaS',
    brandColor: 'linear-gradient(135deg, #5423E8 0%, #865BFF 100%)',
    invertOnHover: true,
    url: 'https://marketingmonster.io',
    summary: 'Designed an all-in-one SEO tools and subscription-based platform, crafting tool discovery flows, membership tiers, and user dashboards.',
  },
  {
    name: 'Kloow',
    icon: '/clients/kloow-16.svg',
    category: 'SEO Tools · SaaS',
    brandColor: '#3A71E1',
    invertOnHover: true,
    url: 'https://kloow.com',
    summary: 'Designed an all-in-one SEO toolkit web app with clean tool navigation, audit views, and streamlined workflows for marketers and site owners.',
  },
  {
    name: 'Kentro',
    icon: '/clients/kentro-16.svg',
    category: 'Email Finder · Lead Outreach · B2B SaaS',
    brandColor: 'linear-gradient(135deg, #5665FC 0%, #4BB5FA 100%)',
    invertOnHover: true,
    url: 'https://kentro.com',
    summary: 'Designed a B2B email finder and lead outreach platform helping teams discover verified company contacts, manage prospect lists, and run targeted outreach.',
  },
  {
    name: 'Movix',
    icon: '/clients/movix-16.svg',
    category: 'Media · Streaming · Product',
    brandColor: '#FF8B07',
    invertOnHover: true,
    summary: 'Crafted media discovery, playback layouts, and clean entertainment browsing interactions.',
  },
];

function ContributionRow({ item, isOpen, isHovered, onHover, onToggle, buttonRef }) {
  return (
    <li className="relative border-t border-black/10 list-none">
      <button
        ref={buttonRef}
        type="button"
        onClick={onToggle}
        onMouseEnter={onHover}
        onFocus={onHover}
        aria-expanded={isOpen}
        className={`group/row relative z-10 w-full flex items-start justify-between gap-4 py-3.5 text-left cursor-pointer bg-transparent border-0 transition-colors duration-150 ${
          isHovered ? 'selected-work-row-hovered' : ''
        } ${isOpen ? 'selected-work-row-open' : ''}`}
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <div
          className={`flex items-start gap-3 min-w-0 flex-1 transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] ${
            isHovered ? 'translate-x-[4px]' : 'translate-x-0'
          }`}
        >
          <span className="flex h-[22px] w-[18px] shrink-0 items-center justify-center">
            <img
              src={item.icon}
              alt={item.name}
              width="18"
              height="18"
              className={`selected-work-logo w-[18px] h-[18px] object-contain transition-all duration-200 ${
                item.invertOnHover ? 'selected-work-invert' : ''
              } ${
                isHovered || isOpen
                  ? 'grayscale-0 opacity-100'
                  : 'grayscale opacity-65'
              }`}
              loading="lazy"
            />
          </span>

          <span className="text-[14.5px] sm:text-[15px] leading-[1.45] font-normal text-left min-w-0">
            <span className={`transition-colors duration-150 ${isHovered ? '!text-white' : 'text-black'}`}>
              {item.name}
            </span>
            <span className={`transition-colors duration-150 ${isHovered ? '!text-white/80' : 'text-[#9CA3AF]'}`}>
              {' '}· {item.category}
            </span>
          </span>
        </div>

        <span
          className={`flex h-[22px] w-4 shrink-0 items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1)] ${
            isHovered
              ? `!text-white ${isOpen ? 'rotate-45' : 'rotate-0'}`
              : isOpen
                ? 'text-black rotate-45'
                : 'text-[#9CA3AF] rotate-0'
          }`}
          aria-hidden="true"
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 3v10M3 8h10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1)] ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pl-[30px] pr-6 pb-4 pt-0.5 flex flex-col items-start gap-2.5 text-left">
            <p
              className="text-[13.5px] sm:text-[14px] leading-[1.55] text-[#4B5563] font-normal text-pretty m-0"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {item.summary}
            </p>
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="group/link inline-flex items-center gap-1 text-[13.5px] font-medium text-black hover:text-[#0012ff] transition-colors cursor-pointer"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <span>Visit website</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

const ABOUT_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Research',
    description: 'Uncovering user needs, business goals, and market landscapes to frame the right problem.'
  },
  {
    step: '02',
    title: 'Strategy & Wireframing',
    description: 'Structuring user journeys, information architecture, and wireframes to validate flows.'
  },
  {
    step: '03',
    title: 'UI/UX & Prototyping',
    description: 'Crafting high-fidelity interfaces, design systems, and interactive prototypes.'
  },
  {
    step: '04',
    title: 'Ship',
    description: 'Delivering production landing pages, interactive prototypes, and front-end handoff.'
  }
];

const ABOUT_STACK_TOOLS = [
  { name: 'Figma', icon: '/stack/figma.svg', brandColor: '#1E1E1E', invertOnHover: false },
  { name: 'Framer', icon: '/stack/framer.svg', brandColor: '#0055FF', invertOnHover: true },
  { name: 'Adobe After Effects', icon: '/stack/after-effects.svg', brandColor: '#00005B', invertOnHover: false },
  { name: 'Google Gemini', icon: '/stack/gemini.svg', brandColor: 'linear-gradient(135deg, #1C7DFF 0%, #4E7CFF 55%, #9B72CB 100%)', invertOnHover: true },
  { name: 'Google Antigravity', icon: '/stack/antigravity.svg', brandColor: 'linear-gradient(135deg, #3186FF 0%, #00B95C 40%, #F5B800 72%, #FC413D 100%)', invertOnHover: true },
  { name: 'Claude', icon: '/stack/claude.svg', brandColor: '#D97757', invertOnHover: true },
  { name: 'Cursor', icon: '/stack/cursor.svg', brandColor: '#000000', invertOnHover: true },
  { name: 'Vite', icon: '/stack/vite.svg', brandColor: 'linear-gradient(135deg, #41D1FF 0%, #BD34FE 100%)', invertOnHover: true },
  { name: 'React', icon: '/stack/react.svg', brandColor: '#087EA4', invertOnHover: true },
  { name: 'ChatGPT', icon: '/stack/chatgpt.svg', brandColor: '#10A37F', invertOnHover: true },
  { name: 'Adobe Illustrator', icon: '/stack/illustrator.svg', brandColor: '#330000', invertOnHover: false },
];

export default function AboutPage({ isOpen, onClose, onOpenPage }) {
  const containerRef = useRef(null);
  const logoTargetRef = useRef(null);
  const heroWordsRef = useRef(null);
  const [openContribution, setOpenContribution] = useState(null);
  const [hoveredContribution, setHoveredContribution] = useState(null);
  const [hlState, setHlState] = useState({ top: 0, height: 0, color: '#0276E8', visible: false });
  const contributionsListRef = useRef(null);
  const contributionBtnRefs = useRef({});
  const [heroWordsWidth, setHeroWordsWidth] = useState(624);

  const handleContributionHover = (item) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    setHoveredContribution(item.name);
    const listEl = contributionsListRef.current;
    const btnEl = contributionBtnRefs.current[item.name];
    if (listEl && btnEl) {
      const listRect = listEl.getBoundingClientRect();
      const btnRect = btnEl.getBoundingClientRect();
      setHlState({
        top: btnRect.top - listRect.top + 3,
        height: Math.max(btnRect.height - 6, 32),
        color: item.brandColor,
        visible: true,
      });
    }
  };

  const handleContributionLeave = () => {
    setHoveredContribution(null);
    setHlState((prev) => ({ ...prev, visible: false }));
  };

  useEffect(() => {
    if (!hoveredContribution) return;
    const item = SELECTED_CONTRIBUTIONS.find((c) => c.name === hoveredContribution);
    if (!item) return;
    const id = requestAnimationFrame(() => handleContributionHover(item));
    const t = setTimeout(() => handleContributionHover(item), 310);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(t);
    };
  }, [openContribution]);
  const [isRendered, setIsRendered] = useState(isOpen);
  const isRenderedRef = useRef(isOpen);

  useEffect(() => {
    // If initial intro is still loading, stage the target logo and content
    if (!window.__hasIntroLoaded && isOpen) {
      if (logoTargetRef.current) gsap.set(logoTargetRef.current, { opacity: 0 });
      const bio = document.getElementById('about-hero-bio');
      if (bio) gsap.set(bio, { opacity: 0, y: 22 });
      const workSec = document.getElementById('about-work-section');
      if (workSec) gsap.set(workSec, { opacity: 0, y: 30 });
      const stackSec = document.getElementById('about-stack-section');
      if (stackSec) gsap.set(stackSec, { opacity: 0, y: 30 });
      const processSec = document.getElementById('about-process-section');
      if (processSec) gsap.set(processSec, { opacity: 0, y: 30 });
      const infoSec = document.getElementById('about-info-section');
      if (infoSec) gsap.set(infoSec, { opacity: 0, y: 30 });
    }

    const clearAllProps = () => {
      const sections = document.querySelectorAll(
        '#about-hero-bio, #about-work-section, #about-stack-section, #about-process-section, #about-info-section'
      );
      if (sections.length) {
        sections.forEach((sec) => gsap.set(sec, { clearProps: 'transform,opacity', opacity: 1 }));
      }
    };

    if (isOpen && window.__hasIntroLoaded) {
      clearAllProps();
    }

    window.addEventListener('introComplete', clearAllProps);
    return () => window.removeEventListener('introComplete', clearAllProps);
  }, [isOpen]);

  // Track exact rendered pixel width of the hero words
  useEffect(() => {
    const el = heroWordsRef.current;
    if (!el) return;

    const updateWidth = () => {
      if (el) {
        // offsetWidth and scrollWidth are immune to GSAP scale/transforms
        const w = el.offsetWidth || el.scrollWidth;
        if (w > 0) {
          setHeroWordsWidth(w);
        }
      }
    };

    updateWidth();
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateWidth);
    }

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        updateWidth();
      });
      ro.observe(el);
    }

    window.addEventListener('resize', updateWidth);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, [isOpen, isRendered]);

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
      id="about-page"
      data-lenis-prevent
      className="fixed inset-0 w-full h-full bg-[#FFFFFF] z-50 overflow-y-auto flex flex-col justify-start text-charcoal font-sans"
    >
      {/* Main Container */}
      <div className="max-w-[90rem] w-full mx-auto flex flex-col gap-10 md:gap-14 px-5 sm:px-6 md:px-[40px] pt-36 lg:pt-40 pb-24 sm:pb-32">

        {/* CENTERED COLUMN: Hero and Content Column */}
        <div className="flex flex-col items-center justify-center w-full mx-auto">
          <div className="w-full max-w-[624px] text-left mx-auto">

            {/* Left-aligned About Hero & Content */}
            <div
              id="about-hero"
              className="intro-fade flex flex-col items-start justify-start z-10 text-left w-full"
            >
              {/* Text & Content Column */}
              <div
                id="about-hero-text-cta"
                className="flex flex-col items-start gap-10 md:gap-14 text-left w-full"
              >
                {/* Hero Bio & Collaborations (matching Home Hero style) */}
                <div id="about-hero-bio" className="flex flex-col items-start gap-[18px] w-full text-left">
                  <div className="flex flex-col items-start gap-[14px] w-full">
                    <h1
                      className="flex flex-col items-start gap-2 w-full text-left m-0 font-normal"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      <span className="text-[15px] text-[#4B5563] font-medium leading-[1.5] tracking-[-0.01em]">
                        About me.
                      </span>

                      <span className="text-[24px] sm:text-[28px] font-normal leading-[1.22] tracking-[-0.028em] text-left">
                        <span className="text-black">From motion graphics in 2017,</span>{' '}
                        <span className="text-[#8E8E93]">
                          to crafting user-centered digital products since 2021.
                        </span>
                      </span>
                    </h1>

                    <div className="flex flex-col items-start gap-3 w-full">
                      <p
                        ref={heroWordsRef}
                        className="text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left w-full"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        My tech journey began in 2017 when I started learning motion graphics, building a strong foundation in timing, visual storytelling, and how digital products should feel in motion. In 2021, I transitioned fully into UX Design, landing my first client gigs and turning that eye for interaction and rhythm into user-centered product solutions.
                      </p>

                      <p
                        className="text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left w-full"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        Since then, the journey has been one of steady growth from early freelance projects to leading design across startups and product teams. Today, I bridge the gap between design systems, user experience, and frontend execution, transforming complex challenges across fintech architectures, AI platforms, and developer tools into intuitive, scalable interfaces built with pixel-level detail, functional motion, and clean code integration.
                      </p>
                    </div>
                  </div>

                  {/* Selected Works & Collaborations — adenekan.me Selected contributions accordion style */}
                  <div
                    className="w-full max-w-[551px] flex flex-col text-left pt-4"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      maxWidth: `${heroWordsWidth}px`,
                    }}
                  >
                    <div className="flex flex-col gap-1 pb-5">
                      <h3
                        className="text-[18px] font-medium text-charcoal tracking-tight m-0"
                        style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 500 }}
                      >
                        Selected works &amp; collaborations
                      </h3>
                      <p className="text-[14px] font-normal leading-[1.5] text-[#4B5563] m-0">
                        Teams I’ve built with, and products we shipped.
                      </p>
                    </div>

                    <ul
                      ref={contributionsListRef}
                      onMouseLeave={handleContributionLeave}
                      className="relative w-full border-b border-black/10 m-0 p-0"
                    >
                      {/* Shared floating aarontran.net-style sticker highlight pill */}
                      <div
                        aria-hidden="true"
                        className="selected-work-hl"
                        style={{
                          transform: `translate3d(0, ${hlState.top}px, 0) scale(${hlState.visible ? 1 : 0.96})`,
                          height: `${hlState.height}px`,
                          background: hlState.color,
                          opacity: hlState.visible ? 1 : 0,
                        }}
                      />
                      {SELECTED_CONTRIBUTIONS.map((item) => (
                        <ContributionRow
                          key={item.name}
                          item={item}
                          isOpen={openContribution === item.name}
                          isHovered={hoveredContribution === item.name}
                          onHover={() => handleContributionHover(item)}
                          buttonRef={(el) => {
                            contributionBtnRefs.current[item.name] = el;
                          }}
                          onToggle={() =>
                            setOpenContribution((prev) => (prev === item.name ? null : item.name))
                          }
                        />
                      ))}
                    </ul>
                  </div>
                </div>

                {/* ROW 1: Professional Work — chisomce.com Work Experience editorial style */}
                <div
                  id="about-work-section"
                  className="w-full max-w-[551px] flex flex-col gap-3 text-left"
                  style={{ maxWidth: `${heroWordsWidth}px`, fontFamily: "'Inter', sans-serif" }}
                >
                  <div className="flex items-baseline justify-between gap-4 pb-1">
                    <h3
                      className="text-[18px] font-medium text-charcoal tracking-tight m-0"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 500 }}
                    >
                      Professional Work
                    </h3>

                    <a
                      href="https://drive.google.com/file/d/10XZrOJKcG-Gi6Yf-UPrUlQP_U7_MIOXa/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      className="text-[14px] sm:text-[15px] font-normal text-black underline decoration-black/20 hover:decoration-current underline-offset-[5px] decoration-[1.5px] transition-[text-decoration-color] duration-200 cursor-pointer shrink-0"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Resume
                    </a>
                  </div>

                  <ul className="flex flex-col w-full border-b border-black/10 m-0 p-0 list-none">
                    {[
                      {
                        company: 'Ascension Africa',
                        role: 'Lead UI/UX & Creative Designer',
                        years: 'Present',
                        desc: 'I lead product and creative design across client ventures and internal products, shaping intuitive interfaces and visual systems.',
                      },
                      {
                        company: 'Academun',
                        role: 'Product Designer · Contract',
                        years: 'Mar 2026',
                        desc: 'I designed the responsive learning platform, course discovery experience, and classroom flows across web and mobile.',
                      },
                      {
                        company: 'Artbok',
                        role: 'Product Designer',
                        years: 'Nov 2024',
                        desc: 'I designed end-to-end product experiences, core user flows, and scalable interface components for web and mobile.',
                      },
                    ].map((exp, idx) => (
                      <li
                        key={idx}
                        className="border-t border-black/10 flex flex-col gap-1.5 py-3.5 text-left"
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <div className="flex flex-col gap-0.5 min-w-0">
                            <span
                              className="text-[14.5px] sm:text-[15px] leading-[1.45] font-normal tracking-normal text-black text-left"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              {exp.company}
                            </span>
                            <span
                              className="text-[13.5px] sm:text-[14px] leading-[1.4] font-normal tracking-normal text-[#9CA3AF] text-left"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              {exp.role}
                            </span>
                          </div>
                          <span className="text-[13px] sm:text-[13.5px] font-normal text-[#9CA3AF] leading-[1.45] text-right whitespace-nowrap shrink-0">
                            {exp.years}
                          </span>
                        </div>
                        <p className="max-w-[34em] text-[13.5px] sm:text-[14px] font-normal text-[#4B5563] leading-[1.55] text-pretty m-0 pt-0.5">
                          {exp.desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ROW 2: Stack - Directly below Professional Work */}
                <div
                  id="about-stack-section"
                  className="w-full max-w-[551px] flex flex-col gap-6 text-left"
                  style={{ maxWidth: `${heroWordsWidth}px` }}
                >
                  <div className="flex flex-col items-start justify-start text-left gap-1 w-full">
                    <h3
                      className="text-[18px] font-medium text-charcoal tracking-tight"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 500 }}
                    >
                      Stack
                    </h3>
                    <p
                      className="text-[14px] font-normal leading-[1.5] text-[#4B5563] text-pretty text-left m-0"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Software tools, development frameworks, and AI workflows I leverage daily to design, prototype, and engineer digital products.
                    </p>
                  </div>

                  {/* Software tools: just their logos */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-3.5 pt-2">
                    {ABOUT_STACK_TOOLS.map((tool) => (
                      <div
                        key={tool.name}
                        aria-label={tool.name}
                        style={{ '--stack-brand': tool.brandColor }}
                        className={`group sticker-icon-btn stack-tool-btn ${tool.invertOnHover ? 'stack-invert-on-hover' : ''} !w-[38px] !h-[38px] sm:!w-[40px] sm:!h-[40px] !p-2 cursor-default`}
                        data-cursor="view"
                      >
                        <span
                          className="social-tooltip pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {tool.name}
                        </span>
                        <img
                          src={tool.icon}
                          alt={tool.name}
                          width="22"
                          height="22"
                          loading="lazy"
                          decoding="async"
                          className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px] object-contain transition-[transform,filter] duration-200 group-hover:scale-110 pointer-events-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* ROW 3: My Design Process — 2x2 button-style sticker cards aligned to hero text column */}
                <div
                  id="about-process-section"
                  className="w-full max-w-[551px] flex flex-col gap-6 text-left"
                  style={{ maxWidth: `${heroWordsWidth}px` }}
                >
                  <div className="flex flex-col items-start justify-start text-left gap-1 w-full">
                    <h3
                      className="text-[18px] font-medium text-charcoal tracking-tight"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 500 }}
                    >
                      My design process
                    </h3>
                    <p
                      className="text-[14px] font-normal leading-[1.5] text-[#4B5563] text-pretty text-left m-0"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      From initial discovery and product strategy to high-fidelity prototyping and front-end execution.
                    </p>
                  </div>

                  <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch text-left">
                    {ABOUT_PROCESS_STEPS.map((step) => (
                      <div
                        key={step.step}
                        className="process-sticker-card group flex flex-col justify-between p-4 sm:p-5 text-left select-none"
                      >
                        <div className="flex flex-col">
                          <AboutProcessSketch step={step.step} />
                          <div className="flex flex-col gap-1.5">
                            <span
                              className="text-[12.5px] text-[#6B7280] font-medium tabular-nums tracking-normal text-left"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              {step.step}
                            </span>
                            <span
                              className="text-[15.5px] text-black font-normal leading-[1.4] tracking-normal text-left transition-colors duration-200 group-hover:text-[#0a6cff]"
                              style={{ fontFamily: "'Inter', sans-serif", fontSize: '15.5px', fontWeight: 400 }}
                            >
                              {step.title}
                            </span>
                            <p
                              className="text-[13.5px] text-[#4B5563] font-normal leading-[1.55] tracking-normal text-pretty text-left m-0 pt-0.5"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ROW 4: Further Information — Aligned to hero text column */}
                <div
                  id="about-info-section"
                  className="w-full max-w-[551px] flex flex-col gap-6 text-left"
                  style={{ maxWidth: `${heroWordsWidth}px` }}
                >
                  <h3
                    className="text-[18px] font-medium text-charcoal tracking-tight"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 500 }}
                  >
                    Further Information
                  </h3>

                  <div
                    className="flex flex-col gap-4 text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left w-full"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    <p>
                      Moses’s work is driven by curiosity, precision, and a constant openness to exploring new perspectives. Operating as a multidisciplinary <span className="font-medium text-black">Product Designer</span>, <span className="font-medium text-black">UX Designer</span>, and <span className="font-medium text-black">Product Engineer</span>, he builds cohesive digital experiences across <span className="font-medium text-black">Mobile &amp; Web</span>.
                    </p>
                    <p>
                      With deep expertise across complex <span className="font-medium text-black">SaaS</span> ecosystems and scalable <span className="font-medium text-black">Design Systems</span>, he unifies strategic product thinking with hands-on technical execution, engineering tactile interfaces with pixel-level precision.
                    </p>
                    <p className="pt-1 text-[15px] font-medium text-black">
                      Expect the unexpected.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
