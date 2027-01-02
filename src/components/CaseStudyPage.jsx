import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { projectsData } from '../data/projectsData';
import LiveSiteReel from './LiveSiteReel';
import { caseStudyDetails, editorialCaseStudies } from '../data/caseStudyDetails';
import {
  DesignProcessSketch,
  UserFlowSketch,
  ImpactMetricsSketch,
} from './CaseStudySketchDiagrams';
import { renderCaseStudyInteraction } from './AltruisoInteractions';
import {
  EASE_IN_OUT_QUART,
  EASE_CSS_DEFAULT,
  QUART_TRANSFORM_DURATION,
  QUART_OPACITY_DURATION,
  prefersReducedMotion,
} from '../utils/physics';

const projectShortNames = {
  cromur: 'CROMUR',
  academun: 'ACADEMUN',
  kentro: 'KENTRO',
  vangoq: 'VANGOQ',
  swingtradefx: 'SWINGTRADEFX',
  altruiso: 'ALTRUISO',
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

export default function CaseStudyPage({ project: propProject, onSelectCaseStudy, onClose, onOpenPage }) {
  const containerRef = useRef(null);
  const [renderedProject, setRenderedProject] = useState(propProject);
  const [isRendered, setIsRendered] = useState(Boolean(propProject));
  const isRenderedRef = useRef(Boolean(propProject));
  const [previewIndex, setPreviewIndex] = useState(null);
  const [activeSection, setActiveSection] = useState('cs-sec-overview');
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);
  const wasOpenRef = useRef(false);

  useLayoutEffect(() => {
    if (propProject) {
      setRenderedProject(propProject);
      setActiveProcessIdx(0);
      isRenderedRef.current = true;
      setIsRendered(true);
    }
  }, [propProject]);

  const project = propProject || renderedProject;
  const story = project ? editorialCaseStudies[project.slug] : null;

  const currentIndex = project
    ? projectsData.findIndex((p) => p.slug === project.slug || p.id === project.id)
    : -1;

  const prevProject =
    currentIndex !== -1
      ? projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length]
      : null;

  const nextProject =
    currentIndex !== -1 ? projectsData[(currentIndex + 1) % projectsData.length] : null;

  useEffect(() => {
    if (!window.__hasIntroLoaded && (propProject || isRendered)) {
      const controls = containerRef.current?.querySelector('#case-study-header-controls');
      if (controls) gsap.set(controls, { opacity: 0, y: -20 });
      const content = containerRef.current?.querySelectorAll(
        '.max-w-\\[90rem\\] > *:not(#case-study-header-controls)'
      );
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
      setScrollPercent(0);
    }
  };

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = prefersReducedMotion();
    const transformDur = reduced ? 0 : QUART_TRANSFORM_DURATION;
    const opacityDur = reduced ? 0 : QUART_OPACITY_DURATION;

    if (propProject) {
      el.scrollTo({ top: 0, behavior: 'instant' });
      setScrollPercent(0);

      if (!window.__hasIntroLoaded) {
        gsap.set(el, { scale: 1, opacity: 1, y: 0 });
        wasOpenRef.current = true;
        return;
      }

      wasOpenRef.current = true;
      gsap.killTweensOf(el);
      gsap.set(el, { opacity: 1, clearProps: 'transform' });

      const headerControls = el.querySelector('#case-study-header-controls');
      if (headerControls) {
        gsap.killTweensOf(headerControls);
        gsap.fromTo(
          headerControls,
          { opacity: 0 },
          { opacity: 1, duration: opacityDur, ease: EASE_CSS_DEFAULT }
        );
      }

      const contentNodes = el.querySelectorAll('.max-w-\\[90rem\\], article');
      if (contentNodes.length > 0) {
        gsap.killTweensOf(contentNodes);
        gsap.fromTo(
          contentNodes,
          { scale: 0.985 },
          {
            scale: 1,
            duration: transformDur,
            ease: EASE_IN_OUT_QUART,
            transformOrigin: 'center top',
            clearProps: 'transform',
          }
        );
        gsap.fromTo(
          contentNodes,
          { opacity: 0 },
          {
            opacity: 1,
            duration: opacityDur,
            ease: EASE_CSS_DEFAULT,
          }
        );
      }
    } else if (isRenderedRef.current) {
      wasOpenRef.current = false;
      gsap.killTweensOf(el);
      gsap.to(el, {
        opacity: 0,
        duration: opacityDur,
        ease: EASE_CSS_DEFAULT,
        onComplete: () => {
          isRenderedRef.current = false;
          setIsRendered(false);
          setRenderedProject(null);
        },
      });
    }
  }, [propProject?.slug, propProject !== null]);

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
        if (e.key === 'ArrowRight') {
          setPreviewIndex((prev) => (prev + 1) % project.gallery.length);
        }
        if (e.key === 'ArrowLeft') {
          setPreviewIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewIndex, project, onClose, onOpenPage]);

  const sectionNavItems = project
    ? [
        { id: 'cs-sec-overview', label: 'Overview' },
        ...(story
          ? [
              ...(story.designProcess ? [{ id: 'cs-sec-process', label: 'Design Process' }] : []),
              ...(story.userFlow ? [{ id: 'cs-sec-userflow', label: 'User Flow' }] : []),
              ...story.sections.map((sec) => ({
                id: `cs-sec-${sec.id}`,
                label: sec.heading,
              })),
              ...(story.metrics || story.impact
                ? [{ id: 'cs-sec-impact', label: story.metrics ? 'Metrics & Impact' : 'Impact & Status' }]
                : []),
            ]
          : []),
      ]
    : [];

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !project || sectionNavItems.length === 0) return;

    setActiveSection(sectionNavItems[0].id);

    let rafId = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const maxScroll = el.scrollHeight - el.clientHeight;
        const pct = maxScroll > 0 ? Math.min(100, Math.max(0, Math.round((el.scrollTop / maxScroll) * 100))) : 0;
        setScrollPercent((prev) => (prev !== pct ? pct : prev));

        const containerRect = el.getBoundingClientRect();
        let current = sectionNavItems[0].id;
        for (const item of sectionNavItems) {
          const target = el.querySelector(`#${item.id}`);
          if (!target) continue;
          const topOffset = target.getBoundingClientRect().top - containerRect.top;
          if (topOffset <= 160) {
            current = item.id;
          }
        }
        setActiveSection((prev) => (prev !== current ? current : prev));
      });
    };

    handleScroll();
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      el.removeEventListener('scroll', handleScroll);
    };
  }, [project?.slug, isRendered]);

  // Animate original parchment sketch diagrams & progress bars as they scroll into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !isRendered) return;

    const boards = Array.from(el.querySelectorAll('.sketch-board'));
    if (!boards.length) return;

    boards.forEach((board) => {
      board.dataset.sketchAnimated = '';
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
            stagger: 0.14,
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
            stagger: 0.14,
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
              duration: 1.2,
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
      { root: el, rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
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
    const targetTop = el.scrollTop + (targetRect.top - containerRect.top) - 96;
    el.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    setActiveSection(sectionId);
  };

  if (!project || (!propProject && !isRendered)) return null;

  const overviewParagraphs = story?.overviewParagraphs || (project.overview ? [project.overview] : []);
  const roleLabel = project.role || 'Lead Designer';
  const statusLabel = story?.status || (project.isDeveloping ? 'In Development' : 'Shipped');

  return (
    <div
      ref={containerRef}
      data-lenis-prevent
      className="case-study-screen fixed inset-0 w-full h-full bg-white z-50 overflow-y-auto flex flex-col justify-start text-charcoal font-sans"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Top Header Controls Bar — Aligned with Home Navbar (top: 20px, h: 40px/42px) */}
      <div
        id="case-study-header-controls"
        className="sticky top-[20px] z-40 w-full flex justify-center items-center mt-[20px] h-[40px] sm:h-[42px] px-5 sm:px-6 md:px-[40px] bg-transparent pointer-events-none shrink-0"
      >
        <div className="w-full max-w-[624px] flex items-center justify-between pointer-events-auto">
          <button
            type="button"
            onClick={handleBack}
            className="group relative sticker-btn-secondary !px-[9px] gap-1.5 shrink-0"
            style={{ fontFamily: "'Inter', sans-serif" }}
            data-cursor="link"
            aria-label="Back"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:-translate-x-0.5">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Back</span>
          </button>

          {/* Right Controls: Visit / Developing CTA + Prev/Next Navigation */}
          <div className="flex items-center gap-[12px]">
            {project.isDeveloping ? (
              <span
                aria-disabled="true"
                className="group relative sticker-btn-secondary !text-[#6B7280] !cursor-not-allowed hover:!transform-none hover:!bg-[#ECEEF2] opacity-80 shrink-0"
              >
                <span
                  className="social-tooltip pointer-events-none absolute top-full right-0 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Currently in development
                </span>
                <span className="relative z-10">Developing</span>
              </span>
            ) : project.websiteUrl ? (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative cta-tactile-btn shrink-0"
                data-cursor="link"
                aria-label={`Visit ${project.title} live website`}
              >
                <span
                  className="social-tooltip pointer-events-none absolute top-full right-0 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Open {story?.linkLabel || project.title}
                </span>
                <span className="relative z-10">Visit</span>
              </a>
            ) : null}

            {/* Previous & Next Project Navigation */}
            <div className="flex items-center gap-[12px] shrink-0">
              <button
                type="button"
                onClick={() => handleNavigate(prevProject)}
                className="group sticker-icon-btn shrink-0"
                aria-label={prevProject ? `Previous: ${prevProject.title}` : 'Previous Project'}
                data-cursor="link"
              >
                <span
                  className="social-tooltip pointer-events-none absolute top-full right-0 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {prevProject ? prevProject.title : 'Previous'}
                </span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate(nextProject)}
                className="group sticker-icon-btn shrink-0"
                aria-label={nextProject ? `Next: ${nextProject.title}` : 'Next Project'}
                data-cursor="link"
              >
                <span
                  className="social-tooltip pointer-events-none absolute top-full right-0 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {nextProject ? nextProject.title : 'Next'}
                </span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Left Editorial Sidebar (xl+: Tick-Rail TOC + Scroll %) */}
      <aside
        aria-label="Case study sections"
        className="hidden xl:flex fixed top-[96px] bottom-8 left-8 2xl:left-[max(48px,calc(50%-620px))] w-[224px] z-30 flex-col justify-between text-left"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <div className="flex flex-col">
          {/* Tick-Rail Table of Contents */}
          {sectionNavItems.length > 0 && (
            <nav
              aria-label="On this page"
              className="flex flex-col gap-3 w-full"
            >
              {sectionNavItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="group/toc flex items-center gap-3 text-left cursor-pointer bg-transparent border-0 p-0 select-none"
                    data-cursor="link"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-[1.5px] shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'w-3.5 bg-black'
                          : 'w-2 bg-black/20 group-hover/toc:w-3 group-hover/toc:bg-black/50'
                      }`}
                    />
                    <span
                      className={`text-[13px] leading-[1.35] truncate transition-colors duration-150 ${
                        isActive
                          ? 'text-black font-medium'
                          : 'text-[#9CA3AF] group-hover/toc:text-black font-normal'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </nav>
          )}
        </div>

        {/* Bottom Scroll Percentage Footer */}
        <div className="flex flex-col gap-1 pt-6 text-left select-none">
          <span className="text-[13px] font-medium text-black tabular-nums leading-none">
            {scrollPercent}%
          </span>
          <span className="text-[12px] font-normal text-[#9CA3AF] leading-[1.4]">
            Lagos, Nigeria
          </span>
        </div>
      </aside>

      {/* Main Content Container — Hero aligned to Home Hero top offset (112/128/144/160px) */}
      <div className="max-w-[90rem] w-full mx-auto flex flex-col px-5 sm:px-6 md:px-[40px] pt-[52px] sm:pt-[66px] md:pt-[82px] lg:pt-[98px] pb-24 sm:pb-32">
        {/* CENTERED CASE STUDY ARTICLE (aligned with header controls max-w-[624px]) */}
        <article className="w-full max-w-[624px] mx-auto flex flex-col text-left">
          {/* EDITORIAL HERO HEADER (adenekan.me style) */}
          <header id="cs-sec-overview" className="flex flex-col items-start gap-3.5 w-full text-left">
            {/* Eyebrow: 22px Project Mark + Category */}
            <div className="flex items-center gap-2.5">
              {story?.icon && (
                <img
                  src={story.icon}
                  alt={project.title}
                  width="22"
                  height="22"
                  className="w-[22px] h-[22px] rounded-[6px] object-contain shrink-0"
                />
              )}
              <span className="text-[13px] font-normal text-[#9CA3AF] leading-none">
                {story?.eyebrow || `${formatCategory(project.category)} · ${project.year}`}
              </span>
            </div>

            {/* Stacked Two-Tone H1 (matching Home/Work/About hero typography) */}
            <h1
              className="flex flex-col text-[20px] sm:text-[24px] leading-[1.25] tracking-[-0.025em] text-left m-0"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
            >
              <span className="text-black">{project.title}</span>
              {story?.subtitle && <span className="text-[#8E8E93]">{story.subtitle}</span>}
            </h1>

            {/* Lead Summary */}
            <p
              className="text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left mt-1 m-0"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {story?.lead || project.overview}
            </p>

            {/* Centered Metadata Strip: Role, Timeline, Status, Link */}
            <dl
              className={`grid grid-cols-2 ${project.websiteUrl ? 'sm:grid-cols-4' : 'sm:grid-cols-3'} gap-x-6 gap-y-4 w-full py-4 mt-3 border-y border-black/10 m-0 text-left`}
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <div className="flex flex-col gap-0.5">
                <dt className="text-[12.5px] font-normal text-[#9CA3AF] leading-[1.4]">Role</dt>
                <dd className="text-[13.5px] font-normal text-black leading-[1.4] m-0">{roleLabel}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="text-[12.5px] font-normal text-[#9CA3AF] leading-[1.4]">Timeline</dt>
                <dd className="text-[13.5px] font-normal text-black leading-[1.4] m-0">{project.year}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="text-[12.5px] font-normal text-[#9CA3AF] leading-[1.4]">Status</dt>
                <dd className="text-[13.5px] font-normal text-black leading-[1.4] m-0">{statusLabel}</dd>
              </div>
              {project.websiteUrl && (
                <div className="flex flex-col gap-0.5">
                  <dt className="text-[12.5px] font-normal text-[#9CA3AF] leading-[1.4]">Link</dt>
                  <dd className="m-0">
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      className="group/link inline-flex items-center gap-1.5 text-[13.5px] font-normal text-black underline decoration-black/25 hover:decoration-black underline-offset-[4px] transition-colors"
                    >
                      {story?.icon && (
                        <img
                          src={story.icon}
                          alt=""
                          width="14"
                          height="14"
                          className="w-[14px] h-[14px] rounded-[4px] object-contain shrink-0"
                        />
                      )}
                      <span>{story?.linkLabel || project.websiteUrl.replace(/^https?:\/\//, '')}</span>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="text-[#9CA3AF] group-hover/link:text-black transition-all duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 shrink-0"
                      >
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </header>

          {/* HERO VISUAL FRAME (clean full-width media, supports 60fps live reel) */}
          {(project.reelFrames || project.video || project.image) && (
            <figure className="mt-9 m-0 w-full">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  if (project.gallery && project.gallery.length > 0) setPreviewIndex(0);
                }}
                className="gallery-media-frame w-full aspect-[4/3] rounded-[20px] corner-apple overflow-hidden cursor-pointer group bg-white"
                data-cursor="view"
              >
                {project.reelFrames ? (
                  <LiveSiteReel
                    frames={project.reelFrames}
                    alt={project.title}
                    duration={project.reelDuration || 18}
                    paused={previewIndex !== null}
                  />
                ) : project.video ? (
                  <video
                    src={project.video}
                    poster={project.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                )}
              </div>
            </figure>
          )}

          {/* OPENING OVERVIEW PROSE */}
          {overviewParagraphs.length > 0 && (
            <div className="flex flex-col gap-4 mt-8 w-full text-left">
              {overviewParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left m-0"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {/* 01. DESIGN PROCESS (Hand-Drawn Sketch Diagram) */}
          {story?.designProcess && (
            <section
              id="cs-sec-process"
              className="flex flex-col items-start w-full mt-14 sm:mt-16 text-left"
            >
              <h2
                className="text-[18px] text-black leading-[1.35] tracking-tight text-left m-0"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 500 }}
              >
                Design Process
              </h2>
              {story.designProcess.intro && (
                <p
                  className="text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left mt-3 m-0"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {story.designProcess.intro}
                </p>
              )}

              <DesignProcessSketch steps={story.designProcess.steps} />
            </section>
          )}

          {/* 02. USER FLOW (Hand-Drawn Flowchart Sketch) */}
          {story?.userFlow && (
            <section
              id="cs-sec-userflow"
              className="flex flex-col items-start w-full mt-14 sm:mt-16 text-left"
            >
              <h2
                className="text-[18px] text-black leading-[1.35] tracking-tight text-left m-0"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 500 }}
              >
                User Flow
              </h2>
              {story.userFlow.intro && (
                <p
                  className="text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left mt-3 m-0"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {story.userFlow.intro}
                </p>
              )}

              <UserFlowSketch steps={story.userFlow.steps} slug={project.slug} />
            </section>
          )}

          {/* 03. SOLUTION & KEY SCREENS (Editorial Chapters) */}
          {story?.sections?.map((sec) => (
            <section
              key={sec.id}
              id={`cs-sec-${sec.id}`}
              className="flex flex-col items-start w-full mt-14 sm:mt-16 text-left"
            >
              <h2
                className="text-[18px] text-black leading-[1.35] tracking-tight text-left m-0"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 500 }}
              >
                {sec.heading}
              </h2>

              <div className="flex flex-col gap-4 mt-3.5 w-full">
                {sec.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left m-0"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {p}
                  </p>
                ))}
              </div>

              {sec.blocks && sec.blocks.length > 0 && (
                <div className="flex flex-col gap-8 mt-8 w-full">
                  {sec.blocks.map((block, bIdx) => {
                    if (block.type === 'interactive' && block.widget) {
                      return (
                        <div key={bIdx} className="w-full">
                          {renderCaseStudyInteraction(block.widget)}
                        </div>
                      );
                    }

                    if (block.type === 'grid' && Array.isArray(block.indices)) {
                      return (
                        <div key={bIdx} className="flex flex-col gap-3 w-full">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                            {block.indices.map((gIdx) => {
                              const imgUrl = project.gallery?.[gIdx];
                              const meta = project.galleryDetails?.[gIdx];
                              if (!imgUrl) return null;
                              return (
                                <div
                                  key={gIdx}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setPreviewIndex(gIdx);
                                  }}
                                  className="gallery-media-frame w-full rounded-[18px] corner-apple overflow-hidden bg-white flex items-center justify-center cursor-pointer group"
                                  data-cursor="view"
                                >
                                  <img
                                    src={imgUrl}
                                    alt={meta ? `${project.title} - ${meta.title}` : `${project.title} screen ${gIdx + 1}`}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-auto object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                                  />
                                </div>
                              );
                            })}
                          </div>
                          {block.note && (
                            <p className="text-[13.5px] sm:text-[14px] text-[#9CA3AF] font-normal leading-[1.55] text-pretty m-0 px-1">
                              {block.note}
                            </p>
                          )}
                        </div>
                      );
                    }

                    const imgUrl = project.gallery?.[block.index];
                    const meta = project.galleryDetails?.[block.index];
                    if (!imgUrl) return null;

                    return (
                      <div key={bIdx} className="flex flex-col gap-3 w-full">
                        <div
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewIndex(block.index);
                          }}
                          className="gallery-media-frame w-full rounded-[20px] corner-apple overflow-hidden bg-white flex items-center justify-center cursor-pointer group"
                          data-cursor="view"
                        >
                          <img
                            src={imgUrl}
                            alt={meta ? `${project.title} - ${meta.title}` : block.title || project.title}
                            loading="lazy"
                            decoding="async"
                            style={{ imageRendering: '-webkit-optimize-contrast' }}
                            className="w-full h-auto max-h-[80vh] object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                          />
                        </div>
                        {block.note && (
                          <p className="text-[13.5px] sm:text-[14px] text-[#9CA3AF] font-normal leading-[1.55] text-pretty m-0 px-1">
                            {block.note}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          ))}

          {/* 04. METRICS & IMPACT (Hand-Drawn Bar Chart + Before/After or Dev Roadmap Sketch) */}
          {(story?.metrics || story?.impact) && (
            <section
              id="cs-sec-impact"
              className="flex flex-col items-start w-full mt-14 sm:mt-16 text-left"
            >
              <h2
                className="text-[18px] text-black leading-[1.35] tracking-tight text-left m-0"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 500 }}
              >
                {story.metrics ? 'Metrics & Impact' : 'Impact & Status'}
              </h2>

              <ImpactMetricsSketch
                metrics={story.metrics}
                impactComparison={story.impactComparison}
                devMilestones={story.devMilestones}
                impactStats={caseStudyDetails[project.slug]?.impactHighlights?.stats}
              />

              {story.impact && (
                <p
                  className="text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left mt-5 m-0"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {story.impact}
                </p>
              )}
            </section>
          )}

          {/* CLOSING STATUS LINE */}
          {story?.closing && (
            <p
              className="mt-14 text-[15px] text-[#9CA3AF] font-normal leading-[1.6] m-0"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {story.closing}
            </p>
          )}
        </article>

        {/* Current & Next Project Thumbnail Strip */}
        <div className="flex items-center justify-center pt-12 pb-8">
          <div className="flex items-center gap-2.5 sm:gap-3 max-w-full py-2 px-4 justify-center flex-wrap">
            {projectsData.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item)}
                className="group relative shrink-0 cursor-pointer bg-transparent border-0 p-0 focus:outline-none hover:z-50"
                data-cursor="link"
                aria-label={`View case study: ${item.title}`}
              >
                <span
                  className="social-tooltip pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.title}
                </span>
                <div
                  className={`w-[63px] h-[47px] sm:w-[74px] sm:h-[53px] rounded-[16px] corner-apple overflow-hidden border transition-all duration-300 ${
                    idx === currentIndex
                      ? 'border-[#0012ff] ring-2 ring-[#0012ff]/40 scale-105 opacity-100 shadow-md'
                      : 'border-black/15 opacity-50 group-hover:opacity-100 group-hover:border-black/40'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FULL-SCREEN IMAGE PREVIEW LIGHTBOX MODAL */}
      {previewIndex !== null &&
        project.gallery &&
        project.gallery[previewIndex] &&
        createPortal(
          <div
            className="fixed inset-0 z-[999999] bg-[rgba(10,10,10,0.95)] backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 md:p-10 select-none font-sans pointer-events-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
          >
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

            <div
              className="w-full h-full my-2 flex items-center justify-center relative overflow-hidden p-1 sm:p-2 md:p-4"
              onClick={() => setPreviewIndex(null)}
            >
              <div
                className="relative border border-white/20 bg-black/40 rounded-[26px] corner-apple overflow-hidden max-h-[88vh] max-w-[96vw] flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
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
