import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projectsData } from '../data/projectsData';
import { handleCardPointerMove, handleCardPointerLeave } from '../utils/cardTilt';

gsap.registerPlugin(ScrollTrigger);

function ProjectGridCard({ project, index, isTwoCols, onSelectCaseStudy }) {
  const cardRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  const handleMouseEnter = () => {
    if (imgRef.current) {
      gsap.to(imgRef.current, { scale: 1.05, duration: 0.6, ease: 'power2.out' });
    }
  };
  const handleMouseLeave = () => {
    if (imgRef.current) {
      gsap.to(imgRef.current, { scale: 1, duration: 0.6, ease: 'power2.inOut' });
    }
  };

  // Column border dividers
  const borderLeftClass = isTwoCols
    ? (index % 2 === 0 ? 'border-l md:border-l' : 'border-l md:border-l-0')
    : (index % 3 === 0 ? 'border-l md:border-l' : 'border-l md:border-l-0');
  const borderRightClass = 'border-r md:border-r';

  return (
    <div
      ref={cardRef}
      onClick={() => onSelectCaseStudy && onSelectCaseStudy(project)}
      onMouseEnter={(e) => {
        handleMouseEnter();
        handleCardPointerMove(e);
      }}
      onMouseMove={handleCardPointerMove}
      onMouseLeave={(e) => {
        handleMouseLeave();
        handleCardPointerLeave(e);
      }}
      className="interactive-card group flex flex-col justify-between bg-[#FFFFFF] cursor-pointer select-none overflow-hidden rounded-[10px] corner-apple border border-black/15 hover:shadow-md"
      data-cursor="view"
    >
      {/* Project Image Panel */}
      <div className="w-full aspect-[4/3] overflow-hidden relative bg-[#F8F9FA]">
        <img
          ref={imgRef}
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out"
        />
      </div>

      {/* Project Footer Meta Strip */}
      <div className="relative flex items-center border-t border-black/15 bg-[#F3F4F6] min-h-[50px] sm:min-h-[54px] px-3.5 py-2.5 sm:px-4 sm:py-3 overflow-hidden">
        {/* Strip lines applied under text */}
        <div
          className="absolute inset-0 bg-[url('/strip-line-seamless.png')] bg-repeat bg-center mix-blend-multiply opacity-80 pointer-events-none transition-opacity duration-300 group-hover:opacity-95"
          style={{ backgroundSize: 'auto 100%' }}
          aria-hidden="true"
        />

        {/* Text */}
        <div className="relative z-10 flex items-center min-w-0 w-full">
          <span
            className="font-mono text-[9px] sm:text-[10px] xl:text-[11px] font-bold tracking-tight sm:tracking-normal uppercase text-[#141414] truncate"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {project.title} / {project.category} / {project.year}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ onSelectCaseStudy, onOpenPage }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="works"
      ref={sectionRef}
      className="w-full bg-[#FFFFFF] text-charcoal py-20 md:py-28"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-[106px] flex flex-col">
        {/* Section Header */}
        <div ref={headerRef} className="flex flex-col items-center justify-center text-center mb-10 sm:mb-14">
          <span className="font-mono text-[11px] sm:text-[12px] tracking-[0.2em] text-[#9A9A9A] font-medium uppercase mb-1">
            04
          </span>
          <h2
            className="text-[32px] sm:text-[40px] md:text-[48px] font-black uppercase leading-none tracking-tight text-charcoal"
            style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.05em' }}
          >
            SELECTED WORKS
          </h2>

          {/* Subtle separator dot */}
          <span className="block w-[3px] h-[3px] rounded-full bg-[#999999] my-5 sm:my-6" />

          {/* Section Body Text Statement */}
          <div className="max-w-3xl mx-auto px-4 mb-4 text-center">
            <p
              className="font-sans font-semibold text-[15px] sm:text-[17px] md:text-[18px] uppercase text-[#6B7280] leading-[1.35] tracking-[-0.02em]"
              style={{ fontFamily: '"Outfit", sans-serif' }}
            >
              A curated showcase of digital products, SaaS platforms, and user-centered experiences.
            </p>
          </div>

          {/* See All Works Button */}
          <div className="mt-2 flex justify-center">
            <button
              type="button"
              onClick={() => onOpenPage && onOpenPage('work')}
              className="group w-[150px] h-[48px] rounded-full bg-black/15 p-[2px] flex items-center justify-center transition-all duration-300 ease-out cursor-pointer select-none active:scale-[0.99] opacity-100"
              data-cursor="link"
            >
              <span className="cta-inner-pressed w-full h-full px-[22px] flex items-center justify-center bg-[#101010] text-white font-sans font-bold text-[11px] sm:text-[12px] tracking-widest uppercase rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.2)] whitespace-nowrap leading-none select-none transition-all duration-200 group-active:scale-[0.965] group-active:shadow-[inset_0_0_6px_rgba(0,0,0,0.55)] group-active:duration-75 active:scale-[0.965] active:shadow-[inset_0_0_6px_rgba(0,0,0,0.55)] active:duration-75">
                SEE ALL WORKS
              </span>
            </button>
          </div>
        </div>

        {/* Selected Works Grid: Row 1 has 2 cols, Row 2 has 3 cols (ONLY 5 CASE STUDIES) */}
        <div className="w-full flex flex-col gap-[6px]" style={{ gap: '6px' }}>
          {/* Row 1: 2-Column Grid (Projects 1 and 2) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[6px]" style={{ gap: '6px' }}>
            {projectsData.slice(0, 2).map((project, index) => (
              <ProjectGridCard
                key={project.id}
                project={project}
                index={index}
                isTwoCols={true}
                onSelectCaseStudy={onSelectCaseStudy}
              />
            ))}
          </div>

          {/* Row 2: 3-Column Grid (Projects 3, 4, and 5) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[6px]" style={{ gap: '6px' }}>
            {projectsData.slice(2, 5).map((project, index) => (
              <ProjectGridCard
                key={project.id}
                project={project}
                index={index + 2}
                isTwoCols={false}
                onSelectCaseStudy={onSelectCaseStudy}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
