import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { projectsData } from '../data/projectsData';
import { caseStudyDetails, caseStudySectionConfig } from '../data/caseStudyDetails';
import { FLUID_SPRING_IN, FLUID_SPRING_OUT, FLUID_SPRING_CONTENT } from '../utils/physics';
import { getTheme } from '../utils/theme';

const projectShortNames = {
  cromur: 'CROMUR',
  academun: 'ACADEMUN',
  kentro: 'KENTRO',
  vangoq: 'VANGOQ',
  swingtradefx: 'SWINGTRADEFX',
  altruiso: 'ALTRUISO'
};

const formatCategory = (category) => {
  if (!category) return '';
  return category
    .toLowerCase()
    .split(' / ')
    .map((part) =>
      part
        .split(' ')
        .map((w) => (w === '&' ? '&' : w.charAt(0).toUpperCase() + w.slice(1)))
        .join(' ')
    )
    .join(' / ');
};

const projectOverviews = {
  cromur: [
    "Cromur is a digital marketplace built for developers, designers, and creators to discover, purchase, and download high-grade digital assets, plugins, and design systems.",
    "From kickoff, I worked closely with the Cromur founder and product team to present a clear product plan and align on the full design process, moving from discovery and wireframes to an agreed dark-mode design system and final UI. Together, we reviewed each milestone and walked through the complete user flow so every touchpoint from search to instant download felt fast, transparent, and trustworthy."
  ],
  academun: [
    "Academun is a modern digital learning platform empowering learners across Latin America to master creative and technical skills through expert-led courses. Designed for high engagement, it features focused course discovery, personalized progress tracking, and interactive video playback across web and mobile."
  ],
  kentro: [
    "Kentro is a high-density B2B sales intelligence workspace that streamlines prospect discovery, verified email lookups, and outbound campaign workflows. By replacing bloated enterprise tools with a lightning-fast, keyboard-driven interface, Kentro accelerates lead building with zero lag."
  ],
  vangoq: [
    "Vangoq Magic AI is a next-generation generative workspace uniting real-time neural canvas rendering, visual prompt presets, and multi-format 3D studio exports. Designed for digital artists and creative teams, it replaces intimidating AI syntax with an approachable, canvas-first creative flow.",
    "Getting to the final product required overcoming early uncertainty around both the design process and the visual style. By looking to Freepik as a primary design inspiration, especially its clean gallery hierarchy, distraction-free dark framing, and intuitive left-rail filtering, I pulled the team together around a structured workflow and a refined studio aesthetic that puts the artwork front and center."
  ],
  swingtradefx: [
    "SwingTradeFX Academy is an institutional forex education and mentorship platform built to transform retail traders into disciplined market operators. Rooted in structured risk management and rule-based execution, the platform replaces emotional trading cycles with clear, repeatable blueprints."
  ],
  altruiso: [
    "Altruiso is an institutional investment and venture-building firm operating across long-term capital deployment and strategic advisory. The platform unites Altruiso Investments and Altruiso Strategies into a sovereign, editorial digital ecosystem featuring interactive portfolio telemetry and seamless partner intake."
  ]
};

export default function CaseStudyPage({ project: propProject, onSelectCaseStudy, onClose, onOpenPage }) {
  const containerRef = useRef(null);
  const [renderedProject, setRenderedProject] = useState(propProject);
  const [isRendered, setIsRendered] = useState(Boolean(propProject));
  const isRenderedRef = useRef(Boolean(propProject));
  const [previewIndex, setPreviewIndex] = useState(null); // index of gallery image being previewed or null
  const [activeSection, setActiveSection] = useState('cs-sec-overview');
  const wasOpenRef = useRef(false);

  // Track dark/light theme for sketch diagrams
  const [theme, setTheme] = useState(getTheme);
  useEffect(() => {
    const handler = (e) => setTheme(e.detail || getTheme());
    window.addEventListener('themechange', handler);
    return () => window.removeEventListener('themechange', handler);
  }, []);

  const isDark = theme === 'dark';

  // Sketch diagram color tokens
  const sk = isDark
    ? {
        outerBg: '#1A1810',
        outerBorder: '#C8B88A',
        outerShadow: 'rgba(0,0,0,0.45)',
        headerBorder: '#C8B88A',
        headerTitle: '#F5EDD8',
        headerSub: '#9B8F70',
        cardBg: '#211F14',
        cardBorder: '#C8B88A',
        cardShadow: 'rgba(0,0,0,0.35)',
        titleColor: '#F5EDD8',
        detailColor: '#B5A98A',
        badgeBg: '#2E2A14',
        badgeBorder: '#C8B88A',
        badgeText: '#F5EDD8',
        arrowStroke: '#C8B88A',
        // User flow second panel
        outerBg2: '#16181A',
        cardBg2: '#1E2022',
      }
    : {
        outerBg: '#FDFAF0',
        outerBorder: '#2D2D2D',
        outerShadow: 'rgba(0,0,0,0.09)',
        headerBorder: '#2D2D2D',
        headerTitle: '#1a1a1a',
        headerSub: '#5a5a5a',
        cardBg: '#FFFEF5',
        cardBorder: '#2D2D2D',
        cardShadow: 'rgba(0,0,0,0.07)',
        titleColor: '#1a1a1a',
        detailColor: '#4a4a4a',
        badgeBg: '#FFF8DC',
        badgeBorder: '#2D2D2D',
        badgeText: '#1a1a1a',
        arrowStroke: '#2D2D2D',
        outerBg2: '#F8F5EC',
        cardBg2: '#FFFEF9',
      };

  useLayoutEffect(() => {
    if (propProject) {
      setRenderedProject(propProject);
      isRenderedRef.current = true;
      setIsRendered(true);
    }
  }, [propProject]);

  const project = propProject || renderedProject;

  const currentIndex = project
    ? projectsData.findIndex((p) => p.slug === project.slug || p.id === project.id)
    : -1;

  const prevProject = currentIndex !== -1
    ? projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length]
    : null;

  const nextProject = currentIndex !== -1
    ? projectsData[(currentIndex + 1) % projectsData.length]
    : null;

  useEffect(() => {
    // If initial intro is still loading, stage elements
    if (!window.__hasIntroLoaded && (propProject || isRendered)) {
      const controls = containerRef.current?.querySelector('#case-study-header-controls');
      if (controls) gsap.set(controls, { opacity: 0, y: -20 });
      const content = containerRef.current?.querySelectorAll('.max-w-\\[90rem\\] > *:not(#case-study-header-controls)');
      if (content?.length) gsap.set(content, { opacity: 0, y: 25 });
    }
  }, [propProject, isRendered]);

  const handleNavigate = (targetProject) => {
    if (!targetProject) return;
    if (onSelectCaseStudy) {
      onSelectCaseStudy(targetProject, true);
    }
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (propProject) {
      el.scrollTo({ top: 0, behavior: 'instant' });

      // On initial page reload, Preloader handles the entrance flight and curtain dissolve
      if (!window.__hasIntroLoaded) {
        gsap.set(el, { scale: 1, opacity: 1, y: 0 });
        wasOpenRef.current = true;
        return;
      }

      const wasAlreadyOpen = wasOpenRef.current;
      if (!wasAlreadyOpen) {
        wasOpenRef.current = true;
        gsap.killTweensOf(el);
        // Fluid Physics-Based Spring Screen In
        gsap.fromTo(el,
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
      }

      const headerControls = el.querySelector('#case-study-header-controls');
      if (headerControls) {
        gsap.killTweensOf(headerControls);
        gsap.fromTo(headerControls,
          { y: -18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, delay: 0.08, ease: FLUID_SPRING_CONTENT }
        );
      }

      const childElements = el.querySelectorAll('.max-w-\\[90rem\\] > *:not(#case-study-header-controls)');
      if (childElements.length > 0) {
        gsap.killTweensOf(childElements);
        gsap.fromTo(childElements,
          { y: 30, opacity: 0, scale: 0.985 },
          { y: 0, opacity: 1, scale: 1, duration: 0.72, delay: wasAlreadyOpen ? 0.06 : 0.14, stagger: 0.04, ease: FLUID_SPRING_CONTENT }
        );
      }
    } else if (isRenderedRef.current) {
      wasOpenRef.current = false;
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
          setRenderedProject(null);
        }
      });
    }
  }, [propProject?.slug, propProject !== null]);

  // Back / Exit handler: Always navigates directly back to the Case Study ('work') page screen
  const handleBack = () => {
    if (onOpenPage) {
      onOpenPage('work');
    }
    if (onClose) {
      onClose();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (previewIndex !== null) {
          e.stopPropagation();
          setPreviewIndex(null);
        } else {
          handleBack();
        }
        return;
      }
      if (previewIndex !== null && project?.gallery) {
        if (e.key === 'ArrowRight') setPreviewIndex((prev) => (prev + 1) % project.gallery.length);
        if (e.key === 'ArrowLeft') setPreviewIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewIndex, project, onClose, onOpenPage]);

  const overviewParagraphs = project
    ? (projectOverviews[project.slug] ||
      (project.overview
        ? [project.overview]
        : [project.quote || 'Detailed case study examination focusing on user research, interface mechanics, and high-fidelity prototyping.']))
    : [];

  const sectionNavItems = project
    ? [
        ...(overviewParagraphs.length > 0 ? [{ id: 'cs-sec-overview', label: 'Project Overview' }] : []),
        ...(caseStudyDetails[project.slug]
          ? caseStudySectionConfig
              .filter((sec) => Boolean(caseStudyDetails[project.slug][sec.key]))
              .map((sec) => ({ id: `cs-sec-${sec.key}`, label: sec.label }))
          : []),
        ...(project.gallery && project.gallery.length > 0
          ? [{ id: 'cs-sec-gallery', label: 'Showcase Gallery' }]
          : []),
      ]
    : [];

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !project || sectionNavItems.length === 0) return;

    setActiveSection(sectionNavItems[0].id);

    const handleScroll = () => {
      const containerRect = el.getBoundingClientRect();
      let current = sectionNavItems[0].id;
      for (const item of sectionNavItems) {
        const target = el.querySelector(`#${item.id}`);
        if (!target) continue;
        const topOffset = target.getBoundingClientRect().top - containerRect.top;
        if (topOffset <= 140) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [project?.slug, isRendered]);

  // Animate sketch diagrams & infographics as they scroll into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !isRendered) return;

    const boards = Array.from(el.querySelectorAll('.sketch-board'));
    if (!boards.length) return;

    // Stage initial hidden state for each board's children
    boards.forEach((board) => {
      gsap.set(board, { opacity: 0, y: 22 });
      const items = board.querySelectorAll('.sketch-item');
      const bars = board.querySelectorAll('.sketch-bar-fill');
      const arrows = board.querySelectorAll('.sketch-arrow');
      if (items.length) gsap.set(items, { opacity: 0, y: 16, scale: 0.96 });
      if (bars.length) {
        bars.forEach((bar) => gsap.set(bar, { attr: { width: 0 } }));
      }
      if (arrows.length) {
        gsap.set(arrows, { opacity: 0, y: -6 });
        const paths = board.querySelectorAll('.sketch-arrow path');
        if (paths.length) gsap.set(paths, { strokeDashoffset: 36 });
      }
    });

    const animateBoard = (board) => {
      if (board.dataset.sketchAnimated === '1') return;
      board.dataset.sketchAnimated = '1';

      const items = board.querySelectorAll('.sketch-item');
      const bars = board.querySelectorAll('.sketch-bar-fill');
      const arrows = board.querySelectorAll('.sketch-arrow');
      const arrowPaths = board.querySelectorAll('.sketch-arrow path');

      const tl = gsap.timeline();
      tl.to(board, { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out', clearProps: 'transform' });

      if (items.length) {
        tl.to(
          items,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.16,
            ease: 'back.out(1.2)',
            clearProps: 'transform',
          },
          '-=0.4'
        );
      }

      if (arrows.length) {
        tl.to(
          arrows,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.16,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          '-=0.55'
        );
      }

      if (arrowPaths.length) {
        tl.to(
          arrowPaths,
          {
            strokeDashoffset: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power2.out',
          },
          '<'
        );
      }

      if (bars.length) {
        bars.forEach((bar, bIdx) => {
          const targetWidth = Number(bar.dataset.targetWidth) || 85;
          tl.to(
            bar,
            {
              attr: { width: targetWidth },
              duration: 1.25,
              ease: 'power2.out',
            },
            bIdx === 0 ? '-=0.45' : '<0.18'
          );
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateBoard(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { root: el, rootMargin: '0px 0px -12% 0px', threshold: 0.18 }
    );

    boards.forEach((board) => observer.observe(board));
    return () => observer.disconnect();
  }, [project?.slug, isRendered]);

  const scrollToSection = (sectionId) => {
    const el = containerRef.current;
    if (!el) return;
    const target = el.querySelector(`#${sectionId}`);
    if (!target) return;
    const containerRect = el.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const targetTop = el.scrollTop + (targetRect.top - containerRect.top) - 88;
    el.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    setActiveSection(sectionId);
  };

  if (!project || (!propProject && !isRendered)) return null;

  return (
    <div
      ref={containerRef}
      data-lenis-prevent
      className="case-study-screen fixed inset-0 w-full h-full bg-white z-50 overflow-y-auto flex flex-col justify-start text-charcoal font-sans"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Top Header Controls Bar — Sticky in place while scrolling */}
      <div 
        id="case-study-header-controls" 
        className="sticky top-0 z-40 w-full flex justify-center pt-4 sm:pt-5 pb-3 sm:pb-4 px-5 sm:px-6 md:px-[40px] bg-transparent pointer-events-none shrink-0"
      >
        <div className="w-full max-w-[501px] flex items-center justify-between pointer-events-auto">
          <button
            type="button"
            onClick={handleBack}
            className="group relative h-[40px] px-4 rounded-full flex items-center gap-2 bg-[#ECEEF2] text-[#111827] font-semibold text-[13px] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-200 cursor-pointer active:scale-[0.98]"
            style={{ fontFamily: "'Inter', sans-serif" }}
            data-cursor="link"
            title="Back"
            aria-label="Back"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.02] pointer-events-none" />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 transition-transform duration-200 group-hover:-translate-x-0.5">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span className="relative z-10">Back</span>
          </button>

          {/* Right Controls: Live Website CTA Button & Navigation Container */}
          <div className="flex items-center gap-2">
            {/* Live Website / Developing CTA Button */}
            {project.isDeveloping ? (
              <span
                aria-disabled="true"
                className="relative h-[40px] px-3.5 sm:px-4 rounded-full flex items-center justify-center bg-[#ECEEF2] text-[#6B7280] font-semibold text-[13px] whitespace-nowrap leading-none select-none overflow-hidden cursor-not-allowed opacity-75 shrink-0"
                style={{ fontFamily: "'Inter', sans-serif" }}
                title={`${project.title} is currently in development`}
              >
                <span className="relative z-10">Developing</span>
              </span>
            ) : project.websiteUrl ? (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative h-[40px] px-3.5 sm:px-4 rounded-full flex items-center justify-center bg-[#0012ff] text-white font-semibold text-[13px] shadow-[0_2px_10px_rgba(0,18,255,0.25),0_1px_3px_rgba(0,0,0,0.08)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-200 cursor-pointer active:scale-[0.98] shrink-0"
                style={{ fontFamily: "'Inter', sans-serif" }}
                data-cursor="link"
                title={`Visit ${project.title} live website`}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/[0.1] pointer-events-none" />
                <span className="relative z-10">Live Website</span>
              </a>
            ) : null}

            {/* Navigation Container: Previous & Next Project Controls */}
            <div 
              className="relative h-[40px] px-1.5 rounded-full flex items-center bg-[#ECEEF2] text-[#111827] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] select-none overflow-hidden shrink-0"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.02] pointer-events-none" />
              <button
                type="button"
                onClick={() => handleNavigate(prevProject)}
                className="group relative z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#111827] hover:bg-black/[0.06] transition-all cursor-pointer active:scale-90"
                title={prevProject ? `Previous: ${prevProject.title}` : 'Previous Project'}
                aria-label="Previous Project"
                data-cursor="link"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:-translate-x-0.5">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <span className="relative z-10 text-[11px] sm:text-[12px] font-semibold text-[#6B7280] px-1.5 sm:px-2 select-none tracking-tight">
                {currentIndex !== -1 ? String(currentIndex + 1).padStart(2, '0') : '01'} / {String(projectsData.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={() => handleNavigate(nextProject)}
                className="group relative z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#111827] hover:bg-black/[0.06] transition-all cursor-pointer active:scale-90"
                title={nextProject ? `Next: ${nextProject.title}` : 'Next Project'}
                aria-label="Next Project"
                data-cursor="link"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:translate-x-0.5">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Left Section Side Navbar (xl+) — stays pinned in place while scrolling */}
      {sectionNavItems.length > 0 && (
        <aside
          aria-label="Case study sections"
          className="hidden xl:flex fixed top-[96px] left-8 xl:left-12 2xl:left-[max(48px,calc(50%-680px))] w-[185px] z-30 flex-col items-start text-left"
        >
          <nav className="flex flex-col items-start gap-2.5 w-full border-l border-black/10 pl-4">
            {sectionNavItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`text-[14px] leading-[20px] text-left transition-colors duration-150 cursor-pointer select-none ${
                    isActive
                      ? 'text-black font-medium'
                      : 'text-[#6B7280] hover:text-black font-normal'
                  }`}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  data-cursor="link"
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>
      )}

      {/* Main Content Container */}
      <div className="max-w-[90rem] w-full mx-auto flex flex-col px-5 sm:px-6 md:px-[40px] pt-4 md:pt-6 pb-24 sm:pb-32">
        
        {/* CENTERED CASE STUDY COLUMN (aligned with header controls max-w-[501px]) */}
        <div className="w-full flex flex-col items-center justify-center pt-2 pb-10 text-left">
          <div className="w-full max-w-[501px] flex flex-col gap-10 text-left">
            {/* ARTIFACT HEADER: Title, Category · Year, Lead & Metadata */}
            <div className="flex flex-col items-start gap-8 w-full text-left">
              <div className="flex flex-col items-start gap-1 w-full">
                <h1
                  className="text-[15px] sm:text-[16px] text-black font-semibold leading-[1.45] tracking-normal text-left"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {project.title}
                </h1>

                <span 
                  className="text-[14px] font-normal text-[#6B7280] leading-[20px] tracking-normal text-left pb-1"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {formatCategory(project.category)} · {project.year}
                </span>

                {(project.quote || project.overview) && (
                  <p 
                    className="text-[14px] sm:text-[15px] text-black font-normal leading-[1.6] tracking-normal text-left text-pretty pt-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {project.quote ? project.quote.replace(/^"|"$/g, '') : project.overview}
                  </p>
                )}
              </div>

              {/* CLIENT & METADATA ROW */}
              <div 
                className="w-full py-4 border-y border-black/10 text-left"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 w-full">
                  <div className="flex flex-col gap-0.5 text-left">
                    <span className="text-[13px] text-[#6B7280] font-normal tracking-normal">Client</span>
                    <span className="text-[14px] font-medium text-black leading-[20px]">{project.client || 'Client Confidential'}</span>
                  </div>
                  <div className="flex flex-col gap-0.5 text-left">
                    <span className="text-[13px] text-[#6B7280] font-normal tracking-normal">Role</span>
                    <span className="text-[14px] font-medium text-black leading-[20px]">{project.role || 'Lead Designer'}</span>
                  </div>
                  <div className="flex flex-col gap-0.5 text-left">
                    <span className="text-[13px] text-[#6B7280] font-normal tracking-normal">Timeline</span>
                    <span className="text-[14px] font-medium text-black leading-[20px]">{project.year}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* HERO SHOWCASE FRAME (aaezekiel.co .note-hero right below header) */}
            {project.image && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  if (project.gallery && project.gallery.length > 0) setPreviewIndex(0);
                }}
                className="card-60fps w-full p-[10px] rounded-[26px] corner-apple cursor-pointer group"
                data-cursor="view"
              >
                <div className="w-full aspect-[4/3] rounded-[20px] corner-apple overflow-hidden bg-[#FFFFFF]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            )}

            {/* PROSE SECTIONS */}
            <div className="flex flex-col gap-4 text-left w-full">
              {overviewParagraphs && overviewParagraphs.length > 0 && (
                <div id="cs-sec-overview" className="flex flex-col items-start justify-start text-left gap-3 w-full">
                  <h3
                    className="text-[14px] sm:text-[15px] font-semibold text-black leading-[1.4] tracking-normal text-left pt-2"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Project Overview
                  </h3>
                  <div className="flex flex-col gap-4 text-left w-full">
                    {overviewParagraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-[14px] sm:text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-left text-pretty"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {caseStudyDetails[project.slug] &&
                caseStudySectionConfig.map((sec) => {
                  const details = caseStudyDetails[project.slug];
                  const content = details[sec.key];
                  if (!content) return null;

                  const processSteps = sec.key === 'designProcess' ? details.designProcessSteps : null;
                  const flowSteps = sec.key === 'userFlow' ? details.userFlowSteps : null;
                  const metricsItems = sec.key === 'metrics' ? details.metricsHighlights : null;
                  const impactData = sec.key === 'impact' ? details.impactHighlights : null;

                  return (
                    <div
                      key={sec.key}
                      id={`cs-sec-${sec.key}`}
                      className="flex flex-col items-start justify-start text-left gap-3 w-full pt-4"
                    >
                      <h3
                        className="text-[14px] sm:text-[15px] font-semibold text-black leading-[1.4] tracking-normal text-left"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {sec.label}
                      </h3>
                      <p
                        className="text-[14px] sm:text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-left text-pretty"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {content}
                      </p>

                      {/* Sketch Infographic: Metrics */}
                      {metricsItems && metricsItems.length > 0 && (
                        <div
                          className="w-full mt-2 sketch-board corner-apple"
                          style={{
                            fontFamily: "'Caveat', cursive",
                            background: sk.outerBg,
                            border: `2px solid ${sk.outerBorder}`,
                            borderRadius: '26px',
                            boxShadow: `3px 4px 0 ${sk.outerShadow}`,
                            padding: '18px 18px 16px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px', borderBottom: `1.5px dashed ${sk.headerBorder}`, paddingBottom: '10px' }}>
                            <span style={{ fontSize: '17px', fontWeight: 700, color: sk.headerTitle, letterSpacing: '0.01em', lineHeight: 1.2 }}>
                              ◈ Key Metrics Snapshot
                            </span>
                            <span style={{ fontSize: '14px', color: sk.headerSub, marginTop: '2px', whiteSpace: 'nowrap' }}>
                              Verified Results
                            </span>
                          </div>

                          <div
                            className={`grid grid-cols-1 ${metricsItems.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-3`}
                          >
                            {metricsItems.map((m, idx) => {
                              const rotations = [-0.5, 0.4, -0.35, 0.5];
                              const rot = rotations[idx % rotations.length];
                              return (
                                <div
                                  key={m.label}
                                  className="sketch-item corner-apple"
                                  style={{
                                    background: sk.cardBg,
                                    border: `1.5px solid ${sk.cardBorder}`,
                                    borderRadius: '20px',
                                    padding: '11px 12px 12px',
                                    boxShadow: `2px 2px 0 ${sk.cardShadow}`,
                                    rotate: `${rot}deg`,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '4px',
                                    textAlign: 'left',
                                  }}
                                >
                                  <div style={{ fontSize: '26px', fontWeight: 700, color: sk.titleColor, lineHeight: 1.05 }}>
                                    {m.value}
                                  </div>
                                  <div style={{ fontSize: '15px', fontWeight: 700, color: sk.titleColor, lineHeight: 1.2 }}>
                                    {m.label}
                                  </div>
                                  <div style={{ fontSize: '13.5px', color: sk.detailColor, lineHeight: 1.3 }}>
                                    {m.note}
                                  </div>
                                  {/* Hand-drawn progress bar */}
                                  <div style={{ marginTop: '5px', width: '100%' }}>
                                    <svg width="100%" height="10" viewBox="0 0 120 10" preserveAspectRatio="none" fill="none">
                                      <rect x="1" y="2" width="118" height="6" rx="3" stroke={sk.cardBorder} strokeWidth="1.2" strokeDasharray="3 1.5" />
                                      <rect x="2.5" y="3.2" width={Math.max(12, Math.round((m.barPct || 75) * 1.15))} data-target-width={Math.max(12, Math.round((m.barPct || 75) * 1.15))} height="3.6" rx="1.8" fill={sk.cardBorder} className="sketch-bar-fill" />
                                    </svg>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Sketch Infographic: Impact */}
                      {impactData && (
                        <div
                          className="w-full mt-2 sketch-board corner-apple"
                          style={{
                            fontFamily: "'Caveat', cursive",
                            background: sk.outerBg2,
                            border: `2px solid ${sk.outerBorder}`,
                            borderRadius: '26px',
                            boxShadow: `3px 4px 0 ${sk.outerShadow}`,
                            padding: '18px 18px 16px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px', borderBottom: `1.5px dashed ${sk.headerBorder}`, paddingBottom: '10px' }}>
                            <span style={{ fontSize: '17px', fontWeight: 700, color: sk.headerTitle, letterSpacing: '0.01em', lineHeight: 1.2 }}>
                              ✦ Measurable Impact
                            </span>
                            <span style={{ fontSize: '14px', color: sk.headerSub, marginTop: '2px', whiteSpace: 'nowrap' }}>
                              Before → After
                            </span>
                          </div>

                          {/* Top Impact Stat Badges */}
                          {impactData.stats && impactData.stats.length > 0 && (
                            <div
                              className={`grid grid-cols-1 ${impactData.stats.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-3 mb-3.5`}
                            >
                              {impactData.stats.map((st, idx) => (
                                <div
                                  key={st.label}
                                  className="sketch-item corner-apple"
                                  style={{
                                    background: sk.badgeBg,
                                    border: `1.5px solid ${sk.badgeBorder}`,
                                    borderRadius: '20px',
                                    padding: '10px 12px',
                                    boxShadow: `2px 2px 0 ${sk.cardShadow}`,
                                    rotate: `${idx % 2 === 0 ? '-0.4deg' : '0.45deg'}`,
                                    textAlign: 'center',
                                  }}
                                >
                                  <div style={{ fontSize: '24px', fontWeight: 700, color: sk.badgeText, lineHeight: 1.1 }}>
                                    {st.value}
                                  </div>
                                  <div style={{ fontSize: '14.5px', fontWeight: 600, color: sk.detailColor, lineHeight: 1.25 }}>
                                    {st.label}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Before -> After Transformation Shift */}
                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                            <div
                              className="sketch-item corner-apple"
                              style={{
                                flex: 1,
                                background: sk.cardBg2,
                                border: `1.5px dashed ${sk.cardBorder}`,
                                borderRadius: '20px',
                                padding: '9px 12px',
                                textAlign: 'left',
                              }}
                            >
                              <div style={{ fontSize: '12px', fontWeight: 700, color: sk.headerSub, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                Before
                              </div>
                              <div style={{ fontSize: '15px', color: sk.detailColor, lineHeight: 1.35 }}>
                                {impactData.before}
                              </div>
                            </div>

                            <div className="flex justify-center shrink-0 sketch-arrow" aria-hidden="true">
                              <svg className="hidden sm:block" width="28" height="20" viewBox="0 0 28 20" fill="none">
                                <path d="M2 10 C8 8, 15 12, 23 10" stroke={sk.arrowStroke} strokeWidth="1.7" strokeDasharray="3 2" strokeLinecap="round" />
                                <path d="M19 5 L25 10 L19 15" stroke={sk.arrowStroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                              <svg className="block sm:hidden" width="20" height="24" viewBox="0 0 20 24" fill="none">
                                <path d="M10 2 C8 8, 12 13, 10 20" stroke={sk.arrowStroke} strokeWidth="1.7" strokeDasharray="3 2" strokeLinecap="round" />
                                <path d="M5 16 L10 22 L15 16" stroke={sk.arrowStroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>

                            <div
                              className="sketch-item corner-apple"
                              style={{
                                flex: 1,
                                background: sk.cardBg2,
                                border: `1.5px solid ${sk.cardBorder}`,
                                borderRadius: '20px',
                                padding: '9px 12px',
                                boxShadow: `2px 2px 0 ${sk.cardShadow}`,
                                textAlign: 'left',
                              }}
                            >
                              <div style={{ fontSize: '12px', fontWeight: 700, color: sk.headerTitle, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                After
                              </div>
                              <div style={{ fontSize: '15px', fontWeight: 700, color: sk.titleColor, lineHeight: 1.35 }}>
                                {impactData.after}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Sketch Diagram: Design Process */}
                      {processSteps && processSteps.length > 0 && (
                        <div
                          className="w-full mt-2 sketch-board corner-apple"
                          style={{
                            fontFamily: "'Caveat', cursive",
                            background: sk.outerBg,
                            border: `2px solid ${sk.outerBorder}`,
                            borderRadius: '26px',
                            boxShadow: `3px 4px 0 ${sk.outerShadow}`,
                            padding: '18px 18px 14px',
                          }}
                        >
                          {/* Header row */}
                          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px', borderBottom: `1.5px dashed ${sk.headerBorder}`, paddingBottom: '10px' }}>
                            <span style={{ fontSize: '17px', fontWeight: 700, color: sk.headerTitle, letterSpacing: '0.01em', lineHeight: 1.2 }}>
                              ✏ Design Process Blueprint
                            </span>
                            <span style={{ fontSize: '14px', color: sk.headerSub, marginTop: '2px', whiteSpace: 'nowrap' }}>
                              {processSteps.length} stages
                            </span>
                          </div>

                          {/* Steps */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                            {processSteps.map((item, idx) => {
                              const rotations = [0.5, -0.4, 0.6, -0.3, 0.4];
                              const rot = rotations[idx % rotations.length];
                              return (
                                <div key={item.step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                  <div
                                    className="sketch-item corner-apple"
                                    style={{
                                      width: '100%',
                                      background: sk.cardBg,
                                      border: `1.5px solid ${sk.cardBorder}`,
                                      borderRadius: '20px',
                                      padding: '10px 13px',
                                      boxShadow: `2px 2px 0 ${sk.cardShadow}`,
                                      rotate: `${rot}deg`,
                                      display: 'flex',
                                      alignItems: 'flex-start',
                                      gap: '11px',
                                    }}
                                  >
                                    {/* Hand-drawn circle number */}
                                    <div style={{ flexShrink: 0, marginTop: '2px' }}>
                                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                                        <ellipse cx="14" cy="14" rx="12" ry="12.5"
                                          stroke={sk.cardBorder} strokeWidth="1.8"
                                          strokeDasharray="2 1.2"
                                          strokeLinecap="round"
                                          transform="rotate(-8 14 14)" />
                                        <text x="14" y="19" textAnchor="middle"
                                          style={{ fontFamily: "'Caveat', cursive", fontSize: '14px', fontWeight: 700, fill: sk.titleColor }}>
                                          {item.step}
                                        </text>
                                      </svg>
                                    </div>
                                    <div style={{ flex: 1, textAlign: 'left' }}>
                                      <div style={{ fontSize: '16px', fontWeight: 700, color: sk.titleColor, lineHeight: 1.3, marginBottom: '3px' }}>
                                        {item.title}
                                      </div>
                                      <div style={{ fontSize: '14.5px', color: sk.detailColor, lineHeight: 1.5 }}>
                                        {item.detail}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Sketchy arrow connector */}
                                  {idx < processSteps.length - 1 && (
                                    <svg width="22" height="28" viewBox="0 0 22 28" fill="none" className="sketch-arrow" style={{ margin: '2px 0', flexShrink: 0 }}>
                                      <path
                                        d="M11 2 C10 8, 12 10, 11 16 C10.5 19, 11 21, 11 24"
                                        stroke={sk.arrowStroke} strokeWidth="1.6" strokeLinecap="round"
                                        strokeDasharray="3 2" fill="none"
                                      />
                                      <path d="M7 20 L11 26 L15 20" stroke={sk.arrowStroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                    </svg>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Sketch Diagram: User Flow */}
                      {flowSteps && flowSteps.length > 0 && (
                        <div
                          className="w-full mt-2 sketch-board corner-apple"
                          style={{
                            fontFamily: "'Caveat', cursive",
                            background: sk.outerBg2,
                            border: `2px solid ${sk.outerBorder}`,
                            borderRadius: '26px',
                            boxShadow: `3px 4px 0 ${sk.outerShadow}`,
                            padding: '18px 18px 14px',
                          }}
                        >
                          {/* Header row */}
                          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px', borderBottom: `1.5px dashed ${sk.headerBorder}`, paddingBottom: '10px' }}>
                            <span style={{ fontSize: '17px', fontWeight: 700, color: sk.headerTitle, letterSpacing: '0.01em', lineHeight: 1.2 }}>
                              {project.slug === 'vangoq' ? '↳ Creator Journey Map' : '↳ Buyer Journey Map'}
                            </span>
                            <span style={{ fontSize: '14px', color: sk.headerSub, marginTop: '2px', whiteSpace: 'nowrap' }}>
                              {project.slug === 'vangoq' ? 'Prompt → Export' : 'Search → Download'}
                            </span>
                          </div>

                          {/* Flow nodes */}
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: '0' }}>
                            {flowSteps.map((node, idx) => {
                              const rotations = [-0.4, 0.5, -0.6, 0.3, -0.5];
                              const rot = rotations[idx % rotations.length];
                              return (
                                <div key={node.stage} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                  <div
                                    className="sketch-item corner-apple"
                                    style={{
                                      width: '100%',
                                      background: sk.cardBg2,
                                      border: `1.5px solid ${sk.cardBorder}`,
                                      borderRadius: '20px',
                                      padding: '10px 13px',
                                      boxShadow: `2px 2px 0 ${sk.cardShadow}`,
                                      rotate: `${rot}deg`,
                                      textAlign: 'left',
                                    }}
                                  >
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                                      <span style={{ fontSize: '16px', fontWeight: 700, color: sk.titleColor, lineHeight: 1.3 }}>
                                        {node.title}
                                      </span>
                                      <span
                                        style={{
                                          fontSize: '12px',
                                          fontWeight: 600,
                                          color: sk.badgeText,
                                          whiteSpace: 'nowrap',
                                          border: `1.5px solid ${sk.badgeBorder}`,
                                          borderRadius: '3px 7px 4px 5px / 5px 3px 7px 4px',
                                          padding: '1px 7px',
                                          background: sk.badgeBg,
                                          fontFamily: "'Caveat', cursive",
                                        }}
                                      >
                                        {node.stage}
                                      </span>
                                    </div>
                                    <div style={{ fontSize: '14.5px', color: sk.detailColor, lineHeight: 1.5 }}>
                                      {node.detail}
                                    </div>
                                  </div>

                                  {/* Sketchy wobbly arrow */}
                                  {idx < flowSteps.length - 1 && (
                                    <svg width="30" height="28" viewBox="0 0 30 28" fill="none" className="sketch-arrow" style={{ margin: '2px 0', flexShrink: 0 }}>
                                      <path
                                        d="M15 2 C13 7, 17 11, 14 17 C13 20, 15 22, 15 25"
                                        stroke={sk.arrowStroke} strokeWidth="1.6" strokeLinecap="round"
                                        strokeDasharray="3.5 2" fill="none"
                                      />
                                      <path d="M10 20.5 L15 26.5 L20 20.5" stroke={sk.arrowStroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                    </svg>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

              {project.gallery && project.gallery.length > 0 && (
                <div id="cs-sec-gallery" className="flex flex-col items-start justify-start text-left gap-1 w-full pt-4">
                  <h3
                    className="text-[14px] sm:text-[15px] font-semibold text-black leading-[1.4] tracking-normal text-left"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Design showcase gallery · {String(project.gallery.length).padStart(2, '0')} frames
                  </h3>
                  <p
                    className="text-[14px] text-[#6B7280] font-normal leading-[20px] tracking-normal text-left text-pretty"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Visual system & interface flows
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* DESIGN SHOWCASE GALLERY FRAMES — Aligned with Header Controls (max-w-[501px]) */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="max-w-[501px] w-full mx-auto flex flex-col gap-10 pt-2 pb-8 text-left">
            {project.gallery.map((imgUrl, gIdx) => {
              const screenMeta = project.galleryDetails && project.galleryDetails[gIdx];
              const frameNumber = String(gIdx + 1).padStart(2, '0');
              return (
                <div key={gIdx} className="flex flex-col gap-3.5 w-full text-left">
                  <div
                    onClick={(e) => { e.stopPropagation(); setPreviewIndex(gIdx); }}
                    className="card-60fps w-full p-[10px] rounded-[26px] corner-apple select-none cursor-pointer group"
                    data-cursor="view"
                  >
                    <div className="gallery-media-frame w-full overflow-hidden rounded-[20px] corner-apple bg-[#FFFFFF] flex items-center justify-center">
                      <img
                        src={imgUrl}
                        alt={screenMeta ? `${project.title} — ${screenMeta.title}` : `${project.title} gallery preview ${gIdx + 1}`}
                        loading="lazy"
                        decoding="async"
                        style={{ imageRendering: '-webkit-optimize-contrast' }}
                        className="w-full h-auto max-h-[80vh] object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    </div>
                  </div>

                  {screenMeta && (
                    <div
                      className="flex flex-col gap-2 px-1 text-left w-full"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="text-[12px] font-medium text-[#6B7280] tabular-nums shrink-0">
                          {frameNumber}
                        </span>
                        <h4 className="text-[14px] sm:text-[15px] font-semibold text-black leading-[1.35] tracking-normal">
                          {screenMeta.title}
                        </h4>
                      </div>

                      <p className="text-[13.5px] sm:text-[14px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty">
                        {screenMeta.summary}
                      </p>

                      {screenMeta.decisions && screenMeta.decisions.length > 0 && (
                        <ul className="flex flex-col gap-1.5 pt-0.5 pl-4 list-disc text-[13px] sm:text-[13.5px] text-[#4B5563] leading-[1.55] marker:text-[#9CA3AF]">
                          {screenMeta.decisions.map((point, pIdx) => (
                            <li key={pIdx} className="text-pretty">
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* BOTTOM PROJECT NAVIGATION BAR (Matching New Navbar Container Style) */}
        <div className="flex flex-col items-center justify-center gap-6 pt-[30px] md:pt-16 pb-8 mt-0">
          {/* Navigation Controls: Separated Previous Icon, 370px Navigation Container, and Next Icon */}
          <div className="flex items-center gap-1.5 xs:gap-2 sm:gap-2.5 select-none max-w-full justify-center">
            {/* Separated Previous Project Icon Button */}
            <button
              type="button"
              onClick={() => handleNavigate(prevProject)}
              className="group relative w-[40px] h-[40px] sm:w-[42px] sm:h-[42px] rounded-full flex items-center justify-center bg-[#ECEEF2] text-[#111827] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-200 cursor-pointer active:scale-95 shrink-0"
              data-cursor="link"
              title={prevProject ? `Previous: ${prevProject.title}` : 'Previous Project'}
              aria-label="Previous Project"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.02] pointer-events-none" />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 transition-transform duration-200 group-hover:-translate-x-0.5">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </button>

            {/* Center 370px Navigation Container */}
            <button
              type="button"
              onClick={() => handleNavigate(nextProject)}
              className="group relative h-[40px] sm:h-[42px] w-[370px] max-w-[calc(100vw-110px)] px-4 sm:px-5 rounded-full flex items-center justify-between gap-3 bg-[#ECEEF2] text-[#111827] font-semibold text-[13px] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-200 cursor-pointer active:scale-[0.98] shrink"
              style={{ fontFamily: "'Inter', sans-serif", width: '370px' }}
              data-cursor="link"
              title={nextProject ? `Next: ${nextProject.title}` : 'Next Project'}
              aria-label="Next Project"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.02] pointer-events-none" />
              <span className="relative z-10 text-[#6B7280] font-medium text-[11px] uppercase tracking-wider shrink-0">
                PROJECT
              </span>
              <span className="relative z-10 text-[#111827] font-semibold text-[13px] truncate text-right">
                {projectShortNames[project.slug] || project.title}
              </span>
            </button>

            {/* Separated Next Project Icon Button */}
            <button
              type="button"
              onClick={() => handleNavigate(nextProject)}
              className="group relative w-[40px] h-[40px] sm:w-[42px] sm:h-[42px] rounded-full flex items-center justify-center bg-[#ECEEF2] text-[#111827] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-200 cursor-pointer active:scale-95 shrink-0"
              data-cursor="link"
              title={nextProject ? `Next: ${nextProject.title}` : 'Next Project'}
              aria-label="Next Project"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.02] pointer-events-none" />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>

            {/* Thumbnail strip of case studies (Matching Preview Page Screen / RandomWorkViewer) */}
            <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto max-w-full py-2 px-4 scrollbar-none justify-start sm:justify-center">
              {projectsData.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item)}
                  className={`w-12 h-9 sm:w-14 sm:h-10 rounded-sm overflow-hidden border transition-all duration-300 shrink-0 cursor-pointer ${
                    idx === currentIndex
                      ? 'border-[#0012ff] ring-2 ring-[#0012ff]/40 scale-105 opacity-100 shadow-md'
                      : 'border-black/15 opacity-50 hover:opacity-100 hover:border-black/40'
                  }`}
                  data-cursor="link"
                  title={item.title}
                  aria-label={`View case study: ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </div>
          </div>

        </div>

      {/* FULL-SCREEN IMAGE PREVIEW LIGHTBOX MODAL */}
      {previewIndex !== null && project.gallery && project.gallery[previewIndex] && createPortal(
        <div 
          className="fixed inset-0 z-[999999] bg-[rgba(10,10,10,0.95)] backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 md:p-10 select-none font-sans pointer-events-auto"
          style={{ fontFamily: "'Inter', sans-serif" }}
          data-lenis-prevent
          onClick={(e) => e.stopPropagation()}
        >
          {/* Lightbox Header */}
          <div className="w-full max-w-[1120px] mx-auto flex justify-start items-center z-10">
            <button
              type="button"
              onClick={() => setPreviewIndex(null)}
              className="group h-[36px] px-4 rounded-full inline-flex items-center gap-2 text-[13px] font-medium tracking-normal text-white bg-white/12 hover:bg-white/20 transition-colors duration-200 cursor-pointer active:scale-95"
              style={{ fontFamily: "'Inter', sans-serif" }}
              data-cursor="link"
              aria-label="Back"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:-translate-x-0.5">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Back</span>
            </button>
          </div>

          {/* Lightbox Main Image Frame */}
          <div 
            className="w-full h-full my-2 flex items-center justify-center relative overflow-hidden p-1 sm:p-2 md:p-4"
            onClick={() => setPreviewIndex(null)}
          >
            <div className="relative border border-white/20 bg-black/40 rounded-[26px] corner-apple overflow-hidden max-h-[88vh] max-w-[96vw] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <img
                src={project.gallery[previewIndex]}
                alt={`${project.title} Preview Frame ${previewIndex + 1}`}
                style={{ imageRendering: '-webkit-optimize-contrast' }}
                className="max-w-full max-h-[84vh] md:max-h-[88vh] object-contain rounded-[20px] corner-apple shadow-none block transition-all duration-500"
              />
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
