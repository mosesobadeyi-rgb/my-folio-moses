import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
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

export default function DesignProcess() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const [heroTextWidth, setHeroTextWidth] = useState(null);

  // Measure the exact width of the hero text column in the hero section
  useEffect(() => {
    const updateBounds = () => {
      const heroTextEl = document.getElementById('hero-text-cta');
      if (heroTextEl) {
        const rect = heroTextEl.getBoundingClientRect();
        if (rect.width > 0) {
          setHeroTextWidth(Math.round(rect.width));
        }
      }
    };

    updateBounds();
    window.addEventListener('resize', updateBounds);
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateBounds);
    }
    return () => window.removeEventListener('resize', updateBounds);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header entrance animation
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Process cards stagger entrance
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.process-card');
        if (cards.length) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: gridRef.current,
                start: 'top 80%',
                toggleActions: 'play none none none',
              },
            }
          );
        }
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="w-full bg-[#FFFFFF] text-charcoal pt-[100px] sm:pt-[120px] pb-20 md:pb-28 font-sans"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-[106px] flex flex-col items-center justify-center w-full">
        {/* Centered Row Container matching Hero section structure */}
        <div className="flex flex-col items-center justify-center w-full mx-auto">
          <div className="inline-flex flex-row items-start justify-start gap-3.5 sm:gap-4 md:gap-5 text-left max-w-full">
            
            {/* Spacer matching hero avatar (36px) so the process section starts where the hero text starts, NOT from the profile image starting point */}
            <div className="w-[36px] shrink-0 hidden sm:block pointer-events-none" aria-hidden="true" />

            {/* Main Content Column: precisely aligned within the starting and ending point of the hero text */}
            <div 
              className="flex flex-col items-start text-left w-full max-w-[580px] sm:max-w-[640px]"
              style={heroTextWidth ? { maxWidth: `${heroTextWidth}px` } : undefined}
            >
              {/* Section Header */}
              <div ref={headerRef} className="flex flex-col items-start justify-start text-left mb-6 sm:mb-8 w-full gap-1">
                <h2
                  className="text-[16px] text-black font-bold leading-[1.65] tracking-normal text-left"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                >
                  My design process
                </h2>
                <p
                  className="text-[16px] text-[#4B5563] font-normal leading-[1.65] tracking-normal text-pretty text-left"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                >
                  From initial discovery and product strategy to high-fidelity prototyping and front-end execution.
                </p>
              </div>

              {/* Grid Bento Layout — Soft Gray Fill, 14px Rounded Corners, 6px Gap */}
              <div ref={gridRef} className="w-full grid grid-cols-1 sm:grid-cols-2 gap-[6px] text-left" style={{ gap: '6px' }}>
                {processSteps.map((step) => {
                  return (
                    <div
                      key={step.step}
                      className="process-card group flex flex-col justify-between bg-[#F5F5F7] rounded-[10px] p-5 sm:p-6 transition-all duration-300 hover:bg-[#EFEFF2] text-left"
                    >
                      {/* Card Content: Step Number, Title & Description matching Hero typography */}
                      <div className="flex flex-col gap-1.5 sm:gap-2">
                        <span
                          className="text-[13px] text-[#94A3B8] font-medium tracking-normal text-left"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {step.step}
                        </span>
                        <h3
                          className="text-[16px] text-black font-bold leading-[1.65] tracking-normal text-left transition-colors duration-300 group-hover:text-[#0012ff]"
                          style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                        >
                          {step.title}
                        </h3>
                        <p
                          className="text-[16px] text-[#4B5563] font-normal leading-[1.65] tracking-normal text-pretty text-left"
                          style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px' }}
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
