import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { randomWorksData } from '../data/randomWorksData';
import { FLUID_SPRING_IN, FLUID_SPRING_OUT, FLUID_SPRING_CONTENT } from '../utils/physics';

export default function RandomWorkViewer({ activeWork: propWork, onClose, onSelectWork, onOpenPage }) {
  const containerRef = useRef(null);
  const activeThumbRef = useRef(null);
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
    if (activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [propWork?.id, renderedWork?.id]);

  const activeWork = propWork || renderedWork;

  const currentIndex = activeWork
    ? randomWorksData.findIndex((w) => w.id === activeWork.id)
    : -1;

  const prevWork =
    currentIndex !== -1
      ? randomWorksData[(currentIndex - 1 + randomWorksData.length) % randomWorksData.length]
      : null;

  const nextWork =
    currentIndex !== -1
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
      el.scrollTo({ top: 0, behavior: 'instant' });
      const wasAlreadyOpen = wasOpenRef.current;
      if (!wasAlreadyOpen) {
        wasOpenRef.current = true;
        gsap.killTweensOf(el);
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
            },
          }
        );
      }

      const headerControls = el.querySelector('#preview-header-controls');
      if (headerControls) {
        gsap.killTweensOf(headerControls);
        gsap.fromTo(
          headerControls,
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

  const handleBackToWork = () => {
    if (onClose) {
      onClose();
    } else if (onOpenPage) {
      onOpenPage('work');
    }
  };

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

  const formatLabel = activeWork.interactiveUrl
    ? 'Interactive'
    : activeWork.video
      ? 'Motion Video'
      : activeWork.slides && activeWork.slides.length > 1
        ? `${activeWork.slides.length} Frames`
        : 'Visual Snapshot';

  const liveUrl = activeWork.websiteUrl || activeWork.url || null;

  return (
    <div
      ref={containerRef}
      data-lenis-prevent
      className="case-study-screen fixed inset-0 w-full h-full bg-white z-[60] overflow-y-auto flex flex-col justify-start text-charcoal font-sans"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Top Header Controls Bar — Aligned with Home Navbar (top: 20px, h: 40px/42px) */}
      <div
        id="preview-header-controls"
        className="sticky top-[20px] z-40 w-full flex justify-center items-center mt-[20px] h-[40px] sm:h-[42px] px-5 sm:px-6 md:px-[40px] bg-transparent pointer-events-none shrink-0"
      >
        <div className="w-full max-w-[624px] flex items-center justify-between pointer-events-auto">
          <button
            type="button"
            onClick={handleBackToWork}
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

          <div className="flex items-center gap-[12px]">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative cta-tactile-btn shrink-0"
                data-cursor="link"
                aria-label={`Visit ${activeWork.title}`}
              >
                <span
                  className="social-tooltip pointer-events-none absolute top-full right-0 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Open {activeWork.title}
                </span>
                <span className="relative z-10">Visit</span>
              </a>
            )}

            {/* Previous & Next Snapshot Navigation */}
            <div className="flex items-center gap-[12px] shrink-0">
              <button
                type="button"
                onClick={() => handleNavigate(prevWork)}
                className="group sticker-icon-btn shrink-0"
                aria-label={prevWork ? `Previous: ${prevWork.title}` : 'Previous Snapshot'}
                data-cursor="link"
              >
                <span
                  className="social-tooltip pointer-events-none absolute top-full right-0 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {prevWork ? prevWork.title : 'Previous'}
                </span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate(nextWork)}
                className="group sticker-icon-btn shrink-0"
                aria-label={nextWork ? `Next: ${nextWork.title}` : 'Next Snapshot'}
                data-cursor="link"
              >
                <span
                  className="social-tooltip pointer-events-none absolute top-full right-0 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {nextWork ? nextWork.title : 'Next'}
                </span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Container — Hero aligned to Home Hero top offset (112/128/144/160px) */}
      <div className="max-w-[90rem] w-full mx-auto flex flex-col px-5 sm:px-6 md:px-[40px] pt-[52px] sm:pt-[66px] md:pt-[82px] lg:pt-[98px] pb-24 sm:pb-32">
        {/* CENTERED EDITORIAL HEADER & CONTENT COLUMN — Matching CaseStudyPage (max-w-[624px]) */}
        <article className="w-full max-w-[624px] mx-auto flex flex-col text-left">
          <header className="flex flex-col items-start gap-3.5 w-full text-left">
            <span
              className="text-[13px] font-normal text-[#9CA3AF] leading-none"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {activeWork.category}
            </span>

            <h1
              className="text-[20px] sm:text-[24px] text-black leading-[1.25] tracking-[-0.025em] text-left m-0"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
            >
              {activeWork.title}
            </h1>

            {activeWork.desc && (
              <p
                className="text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left mt-1 m-0"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {activeWork.desc}
              </p>
            )}
          </header>

          {/* FRAMED MEDIA SHOWCASE — Hugs each snapshot's exact rendered dimensions */}
          <figure className="mt-9 m-0 w-full flex justify-center">
            <div
              className={`viewer-media-frame relative ${
                activeWork.interactiveUrl ? 'w-full' : 'w-fit max-w-full'
              } mx-auto rounded-[28px] corner-apple overflow-hidden flex items-center justify-center`}
              style={{ backgroundColor: activeWork.bg || '#FFFFFF' }}
            >
                {activeWork.interactiveUrl ? (
                  <iframe
                    src={activeWork.interactiveUrl}
                    title={activeWork.title}
                    className="w-full h-[68vh] sm:h-[74vh] border-0 rounded-[28px] corner-apple block"
                    allow="accelerometer; gyroscope"
                  />
                ) : activeWork.slides && activeWork.slides.length > 0 ? (
                  <div className="relative w-fit max-w-full flex items-center justify-center overflow-hidden">
                    <img
                      src={activeWork.slides[slideIndex] || activeWork.image}
                      alt={`${activeWork.title} slide ${slideIndex + 1}`}
                      draggable={false}
                      decoding="async"
                      className="w-auto h-auto max-w-full max-h-[80vh] pointer-events-none block transition-all duration-300"
                    />

                    {activeWork.slides.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSlideIndex((prev) => (prev - 1 + activeWork.slides.length) % activeWork.slides.length);
                        }}
                        className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer active:scale-95 z-30 border border-white/20"
                        data-cursor="link"
                        aria-label="Previous Slide"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="15 18 9 12 15 6" />
                        </svg>
                      </button>
                    )}

                    {activeWork.slides.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSlideIndex((prev) => (prev + 1) % activeWork.slides.length);
                        }}
                        className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer active:scale-95 z-30 border border-white/20"
                        data-cursor="link"
                        aria-label="Next Slide"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>
                    )}

                    {activeWork.slides.length > 1 && (
                      <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full z-30 border border-white/20 shadow-lg">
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
                          />
                        ))}
                        <span className="text-[11px] font-medium text-white/90 ml-1 tabular-nums select-none leading-none">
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
                    className="w-auto h-auto max-w-full max-h-[80vh] block"
                  />
                ) : (
                  <div className="relative w-fit max-w-full flex items-center justify-center">
                    <img
                      src={activeWork.image}
                      alt={activeWork.title}
                      draggable={false}
                      decoding="async"
                      className={`${activeWork.imageDark ? 'snapshot-poster-light ' : ''}w-auto h-auto max-w-full max-h-[80vh] pointer-events-none block`}
                    />
                    {activeWork.imageDark && (
                      <img
                        src={activeWork.imageDark}
                        alt={activeWork.title}
                        draggable={false}
                        decoding="async"
                        className="snapshot-poster-dark absolute inset-0 w-full h-full object-cover pointer-events-none block"
                      />
                    )}
                  </div>
                )}
            </div>
          </figure>
        </article>

        {/* BOTTOM SNAPSHOT THUMBNAIL STRIP — Single horizontal row */}
        <div className="w-full pt-4 pb-8 overflow-x-auto scrollbar-none">
          <div className="flex flex-nowrap items-center gap-2.5 sm:gap-3 w-max mx-auto pt-10 pb-2 px-4">
            {randomWorksData.map((item, idx) => (
              <button
                key={item.id}
                ref={idx === currentIndex ? activeThumbRef : null}
                type="button"
                onClick={() => handleNavigate(item)}
                className="group relative shrink-0 cursor-pointer bg-transparent border-0 p-0 focus:outline-none hover:z-50"
                data-cursor="link"
                aria-label={`View snapshot: ${item.title}`}
              >
                <span
                  className="social-tooltip pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {item.title}
                </span>
                <div
                  className={`relative w-[63px] h-[47px] sm:w-[74px] sm:h-[53px] rounded-[16px] corner-apple overflow-hidden border transition-all duration-300 ${
                    idx === currentIndex
                      ? 'border-[#0012ff] ring-2 ring-[#0012ff]/40 scale-105 opacity-100 shadow-md'
                      : 'border-black/15 opacity-50 group-hover:opacity-100 group-hover:border-black/40'
                  }`}
                >
                  {item.image ? (
                    <>
                      <img
                        src={item.image}
                        alt={item.title}
                        className={`${item.imageDark ? 'snapshot-poster-light ' : ''}w-full h-full object-cover`}
                        loading="lazy"
                        decoding="async"
                      />
                      {item.imageDark && (
                        <img
                          src={item.imageDark}
                          alt={item.title}
                          className="snapshot-poster-dark absolute inset-0 w-full h-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                    </>
                  ) : (
                    <span className="w-full h-full flex items-center justify-center bg-[#18181B] text-white text-[10px] font-semibold tracking-wider">
                      3D
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
