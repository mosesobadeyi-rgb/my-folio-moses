import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import heroAvatar from '../assets/hero-avatar-pure.webp';
import ProfileLampSwitch from './ProfileLampSwitch';
import { FLUID_SPRING_IN, FLUID_SPRING_OUT, FLUID_SPRING_CONTENT } from '../utils/physics';

const ABOUT_CLIENT_LINES = [
  // Line 1:
  [
    { name: 'Altruiso', icon: '/clients/altruiso-16.svg', iconUrl: '/clients/altruiso-icon.svg', category: 'Website · Branding · FinTech', url: 'https://altruiso.com' },
  ],
  // Line 2:
  [
    { name: 'swingtradefxacademy', icon: '/clients/swingtradefx-16.svg', iconUrl: '/clients/swingtradefx-icon.svg', category: 'Fintech · Edtech · Dashboard', url: 'https://swingtradefxacademy.com' },
    { name: 'Academun', icon: '/clients/academun-16.svg', iconUrl: '/clients/academun-icon.svg', category: 'EdTech · SaaS', url: 'https://academun.com' },
    { name: 'Cromur', icon: '/clients/cromur-16.svg', iconUrl: '/clients/cromur-icon.svg', category: 'B2C SaaS', url: 'https://cromur.com' },
    { name: 'Caliber', icon: '/clients/caliber-16.svg', iconUrl: '/clients/caliber-icon.svg', category: 'Product · Branding · Systems' }, // No live website
  ],
  // Line 3:
  [
    { name: 'Vangoq', icon: '/clients/vangoq-16.svg', iconUrl: '/clients/vangoq-icon.svg', category: 'Generative AI · Creative Tools' }, // No live website
    { name: 'Vowl', icon: '/clients/vowl-16.svg', iconUrl: '/clients/vowl-icon.svg', category: 'Design Systems · Web App' }, // No live website
    { name: 'MarketingMonster', icon: '/clients/mm-16.svg', iconUrl: '/clients/mm-icon.svg', category: 'Marketing · SaaS · Growth', url: 'https://marketingmonster.io' },
  ],
  // Line 4:
  [
    { name: 'Kloow', icon: '/clients/kloow-16.svg', iconUrl: '/clients/kloow-icon.svg', category: 'B2C SaaS', url: 'https://kloow.com' },
    { name: 'Kentro', icon: '/clients/kentro-16.svg', iconUrl: '/clients/kentro-icon.svg', category: 'B2B SaaS · Intelligence', url: 'https://kentro.com' },
  ],
];

// Hover Pop-up Container inspired by the user's reference design
function ClientHoverItem({ client }) {
  const linkRef = useRef(null);
  const [placement, setPlacement] = useState('top');
  const [isHovered, setIsHovered] = useState(false);

  const updatePlacement = () => {
    if (linkRef.current) {
      const rect = linkRef.current.getBoundingClientRect();
      // If client link is within 145px of the viewport top, pop to bottom to avoid clipping
      if (rect.top < 145) {
        setPlacement('bottom');
      } else {
        setPlacement('top');
      }
    }
  };

  useEffect(() => {
    if (!isHovered) return;
    const handleScroll = () => updatePlacement();
    window.addEventListener('scroll', handleScroll, { passive: true });
    const aboutEl = document.getElementById('about-page');
    if (aboutEl) aboutEl.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (aboutEl) aboutEl.removeEventListener('scroll', handleScroll);
    };
  }, [isHovered]);

  if (client.url) {
    return (
      <a
        ref={linkRef}
        href={client.url}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => {
          setIsHovered(true);
          updatePlacement();
        }}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative inline-flex items-center gap-1 align-baseline mr-2.5 transition-all duration-200 cursor-pointer"
        data-cursor="link"
      >
        <img
          src={client.icon}
          alt={client.name}
          width="14"
          height="14"
          className="w-[14px] h-[14px] shrink-0 object-contain inline-block -translate-y-[1px]"
        />
        <strong className="font-semibold text-black">{client.name}</strong>

        {/* Hover Pop-up Container: Apple Liquid Motion & Dynamic Top/Bottom Placement */}
        <div
          className={`absolute left-1/2 z-50 flex flex-col items-center select-none ${placement === 'bottom'
            ? 'top-full mt-3 apple-liquid-popup-bottom'
            : 'bottom-full mb-3 apple-liquid-popup-top'
            }`}
        >
          <div className="frosted-glass-container w-[195px] sm:w-[210px] rounded-[14px] corner-apple px-4 py-3.5 flex flex-col items-center text-center">
            {/* Logo Icon */}
            <div className="w-8 h-8 flex items-center justify-center mb-1.5">
              <img
                src={client.iconUrl || client.icon}
                alt={client.name}
                width="32"
                height="32"
                className="w-7 h-7 sm:w-8 sm:h-8 object-contain pointer-events-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
                loading="eager"
              />
            </div>

            {/* Client Name */}
            <span
              className="text-white font-semibold text-[15px] leading-tight tracking-tight whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {client.name}
            </span>

            {/* Services / Category Subtitle */}
            <span
              className="text-[#9CA3AF] font-normal text-[12px] leading-tight mt-1 whitespace-nowrap tracking-normal"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {client.category}
            </span>
          </div>
        </div>
      </a>
    );
  }

  // Clients without a linked website: No pop-up container while hovering
  return (
    <span className="inline-flex items-center gap-1 align-baseline mr-2.5 cursor-default select-none">
      <img
        src={client.icon}
        alt={client.name}
        width="14"
        height="14"
        className="w-[14px] h-[14px] shrink-0 object-contain inline-block -translate-y-[1px]"
      />
      <strong className="font-semibold text-black">{client.name}</strong>
    </span>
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
  { name: 'Figma', icon: '/stack/figma.svg' },
  { name: 'Framer', icon: '/stack/framer.svg' },
  { name: 'Adobe After Effects', icon: '/stack/after-effects.svg' },
  { name: 'Google Gemini', icon: '/stack/gemini.svg' },
  { name: 'Claude', icon: '/stack/claude.svg' },
  { name: 'Cursor', icon: '/stack/cursor.svg' },
  { name: 'Vite', icon: '/stack/vite.svg' },
  { name: 'React', icon: '/stack/react.svg' },
  { name: 'ChatGPT', icon: '/stack/chatgpt.svg' },
  { name: 'Adobe Illustrator', icon: '/stack/illustrator.svg' },
];

export default function AboutPage({ isOpen, onClose, onOpenPage }) {
  const containerRef = useRef(null);
  const logoTargetRef = useRef(null);
  const heroWordsRef = useRef(null);
  const [heroWordsWidth, setHeroWordsWidth] = useState(501);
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

      const childElements = el.querySelectorAll('.max-w-\\[90rem\\] > *');
      if (childElements.length > 0) {
        gsap.killTweensOf(childElements);
        gsap.fromTo(
          childElements,
          { y: 30, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.72,
            delay: 0.14,
            stagger: 0.045,
            ease: FLUID_SPRING_CONTENT,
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
      id="about-page"
      data-lenis-prevent
      className="fixed inset-0 w-full h-full bg-[#FFFFFF] z-50 overflow-y-auto flex flex-col justify-start text-charcoal font-sans"
    >
      {/* Main Container */}
      <div className="max-w-[90rem] w-full mx-auto flex flex-col gap-16 md:gap-24 px-5 sm:px-6 md:px-[40px] pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-24 sm:pb-32">

        {/* CENTERED COLUMN: Hero and Content Column */}
        <div className="flex flex-col items-center justify-center w-full mx-auto">
          <div className="w-full max-w-[567px] text-left mx-auto">

            {/* HERO & CONTENT ROW: Avatar on left, words + experience + further info in right column */}
            <div
              id="about-hero"
              className="intro-fade flex flex-row items-start justify-start z-10 gap-3.5 sm:gap-4 md:gap-5 text-left w-full"
            >
              {/* Hero Profile Image beside the hero text */}
              <div id="about-target-avatar" ref={logoTargetRef} className="shrink-0 pt-1 flex flex-col items-center">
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

              {/* Text & Content Column: starts from where the words start, ends where words end */}
              <div
                id="about-hero-text-cta"
                className="flex flex-col items-start gap-10 md:gap-14 text-left w-full max-w-[501px] flex-1 min-w-0"
              >
                {/* Hero Bio & Collaborations */}
                <div id="about-hero-bio" className="flex flex-col items-start gap-3.5 sm:gap-4 w-full text-left">
                  <div className="flex flex-col items-start gap-3 w-full">
                    <div className="flex flex-col items-start gap-0 w-full">
                      <p
                        className="text-[16px] text-black font-bold leading-[1.65] tracking-normal text-pretty text-left"
                        style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                      >
                        About me..
                      </p>

                      <p
                        ref={heroWordsRef}
                        className="text-[16px] text-[#4B5563] font-normal leading-[1.65] tracking-normal text-pretty text-left w-full"
                        style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                      >
                        My tech journey began in 2017 when I started learning motion graphics, building a strong foundation in timing, visual storytelling, and how digital products should feel in motion. In 2021, I transitioned fully into UX Design, landing my first client gigs and turning that eye for interaction and rhythm into user-centered product solutions.
                      </p>
                    </div>

                    <p
                      className="text-[16px] text-[#4B5563] font-normal leading-[1.65] tracking-normal text-pretty text-left w-full"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                    >
                      Since then, the journey has been one of steady growth from early freelance projects to leading design across startups and product teams. Today, I bridge the gap between design systems, user experience, and frontend execution, transforming complex challenges across fintech architectures, AI platforms, and developer tools into intuitive, scalable interfaces built with pixel-level detail, functional motion, and clean code integration.
                    </p>
                  </div>

                  <div
                    className="text-[16px] text-[#4B5563] font-normal leading-[1.65] tracking-normal text-left w-full max-w-[501px]"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '16px',
                      maxWidth: `${heroWordsWidth}px`
                    }}
                  >
                    <span className="font-medium text-[#4B5563]">Selected works & collaborations:</span>{' '}
                    {ABOUT_CLIENT_LINES[0].map((client) => (
                      <ClientHoverItem key={client.name} client={client} />
                    ))}
                    <br />
                    {ABOUT_CLIENT_LINES[1].map((client) => (
                      <ClientHoverItem key={client.name} client={client} />
                    ))}
                    <br />
                    {ABOUT_CLIENT_LINES[2].map((client) => (
                      <ClientHoverItem key={client.name} client={client} />
                    ))}
                    <br />
                    {ABOUT_CLIENT_LINES[3].map((client) => (
                      <ClientHoverItem key={client.name} client={client} />
                    ))}
                  </div>
                </div>

                {/* ROW 1: Professional Work - Starts where the words start and ends where the words end */}
                <div
                  id="about-work-section"
                  className="w-full max-w-[501px] flex flex-col gap-6 text-left"
                  style={{ maxWidth: `${heroWordsWidth}px` }}
                >
                  <h3
                    className="text-[16px] font-semibold text-charcoal tracking-tight"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600 }}
                  >
                    Professional Work
                  </h3>

                  <div
                    className="flex flex-col gap-5 w-full"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {[
                      { company: 'Ascension Africa', role: 'Lead UI/UX Designer & Creative Designer', years: 'Feb 2025 – Present' },
                      { company: 'Academun', role: 'Contract Product Designer', years: 'Sep 2025 – Mar 2026' },
                      { company: 'Artbok', role: 'Product Designer', years: 'Apr 2024 – Nov 2024' }
                    ].map((exp, idx) => (
                      <div
                        key={idx}
                        className={`flex justify-between items-start gap-4 w-full ${idx > 0 ? 'pt-5 border-t border-black/10' : ''}`}
                      >
                        <div className="flex flex-col gap-1 text-left">
                          <span
                            className="font-medium text-[16px] text-charcoal leading-tight"
                            style={{ fontSize: '16px', fontWeight: 500 }}
                          >
                            {exp.company}
                          </span>
                          <span className="text-[14px] text-[#94A3B8] font-normal">{exp.role}</span>
                        </div>
                        <span className="text-[13px] md:text-[14px] text-[#64748B] font-medium shrink-0 text-right">{exp.years}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center justify-start overflow-visible">
                    <a
                      href="https://drive.google.com/file/d/10XZrOJKcG-Gi6Yf-UPrUlQP_U7_MIOXa/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative h-[40px] px-[16px] rounded-full inline-flex items-center justify-center bg-[#0012ff] text-white font-semibold text-[13px] shadow-[0_2px_10px_rgba(0,18,255,0.25),0_1px_3px_rgba(0,0,0,0.08)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-200 cursor-pointer active:scale-[0.98]"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      data-cursor="link"
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/[0.1] pointer-events-none" />
                      <span className="relative z-10">Read CV</span>
                    </a>
                  </div>
                </div>

                {/* ROW 2: Stack - Directly below Professional Work */}
                <div
                  id="about-stack-section"
                  className="w-full max-w-[501px] flex flex-col gap-6 text-left"
                  style={{ maxWidth: `${heroWordsWidth}px` }}
                >
                  <div className="flex flex-col items-start justify-start text-left gap-1 w-full">
                    <h3
                      className="text-[16px] font-semibold text-charcoal tracking-tight"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600 }}
                    >
                      Stack
                    </h3>
                    <p
                      className="text-[16px] text-[#4B5563] font-normal leading-[1.65] tracking-normal text-pretty text-left"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                    >
                      Software tools, development frameworks, and AI workflows I leverage daily to design, prototype, and engineer digital products.
                    </p>
                  </div>

                  {/* Software tools: just their logos */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-1">
                    {ABOUT_STACK_TOOLS.map((tool) => (
                      <div
                        key={tool.name}
                        title={tool.name}
                        className="group relative w-[38px] h-[38px] sm:w-[40px] sm:h-[40px] rounded-[14px] corner-apple bg-[#F5F5F7] hover:bg-[#EFEFF2] border border-black/[0.04] flex items-center justify-center p-2 transition-all duration-200 hover:scale-105 select-none cursor-default"
                        data-cursor="view"
                      >
                        <img
                          src={tool.icon}
                          alt={tool.name}
                          width="22"
                          height="22"
                          loading="lazy"
                          decoding="async"
                          className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px] object-contain transition-transform duration-200 group-hover:scale-110 pointer-events-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* ROW 3: My Design Process - Directly below Stack */}
                <div
                  id="about-process-section"
                  className="w-full max-w-[501px] flex flex-col gap-6 text-left"
                  style={{ maxWidth: `${heroWordsWidth}px` }}
                >
                  <div className="flex flex-col items-start justify-start text-left gap-1 w-full">
                    <h3
                      className="text-[16px] font-semibold text-charcoal tracking-tight"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600 }}
                    >
                      My design process
                    </h3>
                    <p
                      className="text-[16px] text-[#4B5563] font-normal leading-[1.65] tracking-normal text-pretty text-left"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                    >
                      From initial discovery and product strategy to high-fidelity prototyping and front-end execution.
                    </p>
                  </div>

                  {/* Grid Bento Layout — Uniform 80% Frosted Light Glass, 10px Rounded Corners, 6px Gap */}
                  <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-[6px] text-left" style={{ gap: '6px' }}>
                    {ABOUT_PROCESS_STEPS.map((step) => (
                      <div
                        key={step.step}
                        className="process-card group flex flex-col justify-between bg-[#F5F5F7] rounded-[14px] corner-apple p-5 sm:p-6 transition-all duration-300 hover:bg-[#EFEFF2] text-left"
                      >
                        <div className="flex flex-col gap-1.5 sm:gap-2">
                          <span
                            className="text-[13px] text-[#94A3B8] font-medium tracking-normal text-left"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {step.step}
                          </span>
                          <h4
                            className="text-[16px] text-black font-bold leading-[1.65] tracking-normal text-left transition-colors duration-300 group-hover:text-[#0012ff]"
                            style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                          >
                            {step.title}
                          </h4>
                          <p
                            className="text-[15px] sm:text-[16px] text-[#4B5563] font-normal leading-[1.65] tracking-normal text-pretty text-left"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ROW 4: Further Information - Starts where the words start and ends where the words end */}
                <div
                  id="about-info-section"
                  className="w-full max-w-[501px] flex flex-col gap-6 text-left"
                  style={{ maxWidth: `${heroWordsWidth}px` }}
                >
                  <h3
                    className="text-[16px] font-semibold text-charcoal tracking-tight"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600 }}
                  >
                    Further Information
                  </h3>

                  <div
                    className="flex flex-col gap-6 text-[16px] text-[#374151] font-normal leading-[1.65] w-full"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                  >
                    <p>
                      Moses’s work is driven by curiosity, precision, and a constant openness to exploring new perspectives. Operating as a multidisciplinary <strong className="font-semibold text-black">Product Designer</strong>, <strong className="font-semibold text-black">UX Designer</strong>, and <strong className="font-semibold text-black">Product Engineer</strong>, he builds cohesive digital experiences across <strong className="font-semibold text-black">Mobile &amp; Web</strong>.
                    </p>
                    <p>
                      With deep expertise across complex <strong className="font-semibold text-black">SaaS</strong> ecosystems and scalable <strong className="font-semibold text-black">Design Systems</strong>, he unifies strategic product thinking with hands-on technical execution—engineering tactile interfaces with pixel-level precision.
                    </p>
                    <p className="pt-1 text-[16px] md:text-[17px] font-semibold text-charcoal">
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
