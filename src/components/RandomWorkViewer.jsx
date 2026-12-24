import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { randomWorksData } from '../data/randomWorksData';
import { FLUID_SPRING_IN, FLUID_SPRING_OUT, FLUID_SPRING_CONTENT } from '../utils/physics';

export default function RandomWorkViewer({ activeWork: propWork, onClose, onSelectWork, onOpenPage }) {
  const containerRef = useRef(null);
  const wasOpenRef = useRef(false);
  const [renderedWork, setRenderedWork] = useState(propWork);
  const [isRendered, setIsRendered] = useState(Boolean(propWork));
  const isRenderedRef = useRef(Boolean(propWork));
  const [slideIndex, setSlideIndex] = useState(0);

  useLayoutEffect(() => {
    if (propWork) {
      setRenderedWork(propWork);
      isRenderedRef.current = true;
      setIsRendered(true);
    }
  }, [propWork]);

  useEffect(() => {
    setSlideIndex(0);
  }, [propWork?.id, renderedWork?.id]);

  const activeWork = propWork || renderedWork;

  const currentIndex = activeWork
    ? randomWorksData.findIndex((w) => w.id === activeWork.id)
    : -1;

  const prevWork = currentIndex !== -1
    ? randomWorksData[(currentIndex - 1 + randomWorksData.length) % randomWorksData.length]
    : null;

  const nextWork = currentIndex !== -1
    ? randomWorksData[(currentIndex + 1) % randomWorksData.length]
    : null;

  const handleNavigate = (targetWork) => {
    if (!targetWork) return;
    if (onSelectWork) {
      onSelectWork(targetWork, true);
    }
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  // Entrance & Exit animation as a full dedicated page screen with Fluid Physics Spring
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (propWork) {
      const wasAlreadyOpen = wasOpenRef.current;
      if (!wasAlreadyOpen) {
        wasOpenRef.current = true;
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
      }

      const headerControls = el.querySelector('#preview-header-controls');
      if (headerControls) {
        gsap.killTweensOf(headerControls);
        gsap.fromTo(headerControls,
          { y: -18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, delay: 0.08, ease: FLUID_SPRING_CONTENT }
        );
      }

      const childElements = el.querySelectorAll('.max-w-\\[90rem\\] > *:not(#preview-header-controls)');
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
            delay: wasAlreadyOpen ? 0.06 : 0.14,
            stagger: 0.04,
            ease: FLUID_SPRING_CONTENT,
          }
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
          setRenderedWork(null);
        },
      });
    }
  }, [propWork?.id, propWork !== null]);

  // Back / Exit handler
  const handleBackToWork = () => {
    if (onClose) {
      onClose();
    } else if (onOpenPage) {
      onOpenPage('work');
    }
  };

  // Keyboard navigation shortcuts
  useEffect(() => {
    if (!activeWork) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleBackToWork();
        return;
      }
      if (e.key === 'ArrowRight' && currentIndex !== -1) {
        const nextIndex = (currentIndex + 1) % randomWorksData.length;
        handleNavigate(randomWorksData[nextIndex]);
      } else if (e.key === 'ArrowLeft' && currentIndex !== -1) {
        const prevIndex = (currentIndex - 1 + randomWorksData.length) % randomWorksData.length;
        handleNavigate(randomWorksData[prevIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeWork, currentIndex, onSelectWork]);

  if (!activeWork || (!propWork && !isRendered)) return null;

  return (
    <div
      ref={containerRef}
      data-lenis-prevent
      className="fixed inset-0 w-full h-full bg-[#FFFFFF] z-[60] overflow-y-auto flex flex-col justify-start text-charcoal font-sans"
    >
      {/* Top Header Controls Bar — Sticky in place while scrolling */}
      <div 
        id="preview-header-controls" 
        className="sticky top-0 z-40 w-full flex justify-center pt-4 sm:pt-5 pb-3 sm:pb-4 px-5 sm:px-6 md:px-[40px] bg-transparent pointer-events-none shrink-0"
      >
        <div className="w-full max-w-[501px] flex items-center justify-between pointer-events-auto">
          <button
            type="button"
            onClick={handleBackToWork}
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

          {/* Navigation Container: Previous & Next Snapshot Controls */}
          <div 
            className="relative h-[40px] px-1.5 rounded-full flex items-center bg-[#ECEEF2] text-[#111827] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] select-none overflow-hidden"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.02] pointer-events-none" />
            
            <button
              type="button"
              onClick={() => handleNavigate(prevWork)}
              className="group relative z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#111827] hover:bg-black/[0.06] transition-all cursor-pointer active:scale-90"
              title={prevWork ? `Previous: ${prevWork.title}` : 'Previous Snapshot'}
              aria-label="Previous Snapshot"
              data-cursor="link"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:-translate-x-0.5">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <span className="relative z-10 text-[11px] sm:text-[12px] font-semibold text-[#6B7280] px-1.5 sm:px-2 select-none tracking-tight">
              {currentIndex !== -1 ? String(currentIndex + 1).padStart(2, '0') : '01'} / {String(randomWorksData.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => handleNavigate(nextWork)}
              className="group relative z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#111827] hover:bg-black/[0.06] transition-all cursor-pointer active:scale-90"
              title={nextWork ? `Next: ${nextWork.title}` : 'Next Snapshot'}
              aria-label="Next Snapshot"
              data-cursor="link"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:translate-x-0.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-[90rem] w-full mx-auto flex flex-col px-5 sm:px-6 md:px-[40px] pt-4 md:pt-6 pb-20">
        
        {/* CENTERED ARTIFACT HEADER & CONTENT COLUMN — Matching CaseStudyPage style */}
        <div className="w-full flex flex-col items-center justify-center pt-2 pb-6 sm:pb-8 text-left">
          <div 
            className="w-full max-w-[501px] flex flex-col gap-3 sm:gap-3.5 text-left"
            style={{ maxWidth: '501px' }}
          >
            <span 
              className="text-[13px] sm:text-[14px] font-medium text-[#94A3B8] tracking-normal text-left"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {activeWork.category} • {activeWork.year}
            </span>

            <h1
              className="text-[16px] text-black font-bold leading-[1.65] tracking-normal text-left"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
            >
              {activeWork.title}
            </h1>

            {activeWork.desc && (
              <p 
                className="text-[16px] text-[#4B5563] font-normal leading-[1.65] tracking-normal text-left text-pretty"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
              >
                {activeWork.desc}
              </p>
            )}
          </div>
        </div>

        {/* MAIN PREVIEW IMAGE SHOWCASE PANEL — Expanded Gallery Size for Immersive Preview */}
        <div
          className="w-full min-h-0 sm:min-h-[70vh] lg:min-h-[85vh] xl:min-h-[88vh] flex items-center justify-center relative overflow-hidden rounded-none my-2 mb-[26px] sm:mb-10"
        >
          <div className="relative max-w-full max-h-full w-full flex items-center justify-center">
            <div 
              className="viewer-media-frame relative overflow-hidden rounded-[26px] corner-apple shadow-none inline-flex items-center justify-center max-w-full"
              style={{ backgroundColor: activeWork.bg || '#FFFFFF' }}
            >
              {activeWork.interactiveUrl ? (
                <iframe
                  src={activeWork.interactiveUrl}
                  title={activeWork.title}
                  className="w-[92vw] sm:w-[88vw] max-w-[1120px] h-[78vh] sm:h-[85vh] border-0 rounded-[26px] corner-apple block"
                  allow="accelerometer; gyroscope"
                />
              ) : activeWork.slides && activeWork.slides.length > 0 ? (
                <div className="relative w-auto h-auto max-w-full flex items-center justify-center overflow-hidden">
                  <img
                    src={activeWork.slides[slideIndex] || activeWork.image}
                    alt={`${activeWork.title} slide ${slideIndex + 1}`}
                    draggable={false}
                    decoding="async"
                    className="max-h-[78vh] sm:max-h-[85vh] lg:max-h-[88vh] xl:max-h-[90vh] max-w-full w-auto h-auto object-contain rounded-[26px] corner-apple pointer-events-none block transition-all duration-300"
                  />

                  {/* Left / Prev Slide Button */}
                  {activeWork.slides.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSlideIndex((prev) => (prev - 1 + activeWork.slides.length) % activeWork.slides.length);
                      }}
                      className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-xl cursor-pointer active:scale-95 z-30 border border-white/20"
                      data-cursor="link"
                      title="Previous Slide"
                      aria-label="Previous Slide"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                  )}

                  {/* Right / Next Slide Button */}
                  {activeWork.slides.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSlideIndex((prev) => (prev + 1) % activeWork.slides.length);
                      }}
                      className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-xl cursor-pointer active:scale-95 z-30 border border-white/20"
                      data-cursor="link"
                      title="Next Slide"
                      aria-label="Next Slide"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  )}

                  {/* Bottom Slide Dots & Counter Pill */}
                  {activeWork.slides.length > 1 && (
                    <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/70 backdrop-blur-md px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full z-30 border border-white/20 shadow-xl">
                      {activeWork.slides.map((_, sIdx) => (
                        <button
                          key={sIdx}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSlideIndex(sIdx);
                          }}
                          className={`transition-all duration-300 rounded-full cursor-pointer ${
                            slideIndex === sIdx
                              ? 'w-5 h-2 bg-white'
                              : 'w-2 h-2 bg-white/40 hover:bg-white/70'
                          }`}
                          aria-label={`Go to slide ${sIdx + 1}`}
                          title={`Slide ${sIdx + 1}`}
                        />
                      ))}
                      <span className="text-[11px] sm:text-[12px] font-mono text-white/90 ml-1 font-semibold select-none leading-none">
                        {slideIndex + 1} / {activeWork.slides.length}
                      </span>
                    </div>
                  )}
                </div>
              ) : activeWork.video ? (
                <video
                  src={activeWork.video}
                  poster={activeWork.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="max-h-[78vh] sm:max-h-[85vh] lg:max-h-[88vh] xl:max-h-[90vh] max-w-full w-auto h-auto object-contain rounded-[26px] corner-apple block"
                />
              ) : (
                <img
                  src={activeWork.image}
                  alt={activeWork.title}
                  draggable={false}
                  decoding="async"
                  className="max-h-[78vh] sm:max-h-[85vh] lg:max-h-[88vh] xl:max-h-[90vh] max-w-full w-auto h-auto object-contain rounded-[26px] corner-apple pointer-events-none block"
                />
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM SNAPSHOT NAVIGATION BAR (Matching CaseStudyPage Style) */}
        <div className="flex flex-col items-center justify-center gap-6 pt-[30px] md:pt-16 pb-8 mt-0">
          {/* Navigation Controls: Separated Previous Icon, 370px Navigation Container, and Next Icon */}
          <div className="flex items-center gap-1.5 xs:gap-2 sm:gap-2.5 select-none max-w-full justify-center">
            {/* Separated Previous Snapshot Icon Button */}
            <button
              type="button"
              onClick={() => handleNavigate(prevWork)}
              className="group relative w-[40px] h-[40px] sm:w-[42px] sm:h-[42px] rounded-full flex items-center justify-center bg-[#ECEEF2] text-[#111827] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-200 cursor-pointer active:scale-95 shrink-0"
              data-cursor="link"
              title={prevWork ? `Previous: ${prevWork.title}` : 'Previous Snapshot'}
              aria-label="Previous Snapshot"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.02] pointer-events-none" />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 transition-transform duration-200 group-hover:-translate-x-0.5">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </button>

            {/* Center 370px Navigation Container — Displaying matching current snapshot title */}
            <button
              type="button"
              onClick={() => handleNavigate(nextWork)}
              className="group relative h-[40px] sm:h-[42px] w-[370px] max-w-[calc(100vw-110px)] px-4 sm:px-5 rounded-full flex items-center justify-between gap-3 bg-[#ECEEF2] text-[#111827] font-semibold text-[13px] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-200 cursor-pointer active:scale-[0.98] shrink"
              style={{ fontFamily: "'Inter', sans-serif", width: '370px' }}
              data-cursor="link"
              title={activeWork ? activeWork.title : 'Snapshot'}
              aria-label={activeWork ? activeWork.title : 'Snapshot'}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.02] pointer-events-none" />
              <span className="relative z-10 text-[#6B7280] font-medium text-[11px] uppercase tracking-wider shrink-0">
                SNAPSHOT
              </span>
              <span className="relative z-10 text-[#111827] font-semibold text-[13px] truncate text-right">
                {activeWork.title}
              </span>
            </button>

            {/* Separated Next Snapshot Icon Button */}
            <button
              type="button"
              onClick={() => handleNavigate(nextWork)}
              className="group relative w-[40px] h-[40px] sm:w-[42px] sm:h-[42px] rounded-full flex items-center justify-center bg-[#ECEEF2] text-[#111827] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] whitespace-nowrap leading-none select-none overflow-hidden transition-all duration-200 cursor-pointer active:scale-95 shrink-0"
              data-cursor="link"
              title={nextWork ? `Next: ${nextWork.title}` : 'Next Snapshot'}
              aria-label="Next Snapshot"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-black/[0.02] pointer-events-none" />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>

          {/* Thumbnail strip of snapshots */}
          <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto max-w-full py-2 px-4 scrollbar-none justify-start sm:justify-center">
            {randomWorksData.map((item, idx) => (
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
                aria-label={`View snapshot: ${item.title}`}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="w-full h-full flex items-center justify-center bg-[#18181B] text-white font-mono text-[9px] font-bold tracking-wider">
                    3D
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
