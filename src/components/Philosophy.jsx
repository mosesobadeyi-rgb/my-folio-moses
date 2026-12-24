import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const servicesList = [
  { id: 'srv-1', title: 'UI/UX Design', tiltClass: 'rotate-0 md:-rotate-[16deg] md:-translate-y-1.5 hover:md:-rotate-[12deg]' },
  { id: 'srv-2', title: 'Web Design', tiltClass: 'rotate-0 hover:-translate-y-1' },
  { id: 'srv-3', title: 'Product & App Design', tiltClass: 'rotate-0 hover:-translate-y-1' },
  { id: 'srv-4', title: 'No Code Development', tiltClass: 'rotate-0 hover:-translate-y-1' },
  { id: 'srv-5', title: 'AI Engineer', tiltClass: 'rotate-0 hover:-translate-y-1' },
  { id: 'srv-6', title: 'Motion Design', tiltClass: 'rotate-0 md:rotate-[16deg] md:-translate-y-1.5 hover:md:rotate-[12deg]' },
];

export default function Philosophy({ onOpenPage }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const headlineRef = useRef(null);
  const clusterRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // 1. Header entrance
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // 2. Headline entrance
      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // 3. Service sticker pills entrance animation
      if (clusterRef.current) {
        const pills = clusterRef.current.querySelectorAll('.service-sticker');
        if (pills.length) {
          gsap.fromTo(
            pills,
            { opacity: 0, y: 30, scale: 0.9 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: 'back.out(1.3)',
              scrollTrigger: {
                trigger: clusterRef.current,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            }
          );
        }
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handlePillClick = (serviceId) => {
    if (onOpenPage) {
      onOpenPage('service', serviceId);
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full bg-[#FFFFFF] text-charcoal pt-[120px] pb-0 font-sans overflow-visible"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-[106px] flex flex-col">

        {/* Section Header */}
        <div ref={headerRef} className="flex flex-col items-center justify-center text-center mb-6 sm:mb-8">
          <h2 
            className="text-[18px] font-bold uppercase leading-none tracking-tight text-charcoal mb-3 sm:mb-4"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 700 }}
          >
            SERVICES
          </h2>

          {/* Main High-Impact Statement / Subtext */}
          <div ref={headlineRef} className="flex flex-col gap-1.5 max-w-3xl mx-auto px-4 text-center">
            <p
              className="font-medium text-[16px] text-[#6B7280] leading-[1.4] tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 500 }}
            >
              No half measures, no compromises, just purposeful design.
            </p>
            <p
              className="font-medium text-[16px] text-[#94A3B8] leading-[1.4] tracking-tight"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 500 }}
            >
              I only take on work where I can deliver at the highest level.
            </p>
          </div>
        </div>

        {/* Uniform Sized & Uniform Colored Sticker Pills Cluster (2 Columns on Mobile) */}
        <div 
          ref={clusterRef} 
          className="w-full max-w-5xl mx-auto pt-0 pb-0 flex items-center justify-center select-none"
        >
          <div className="grid grid-cols-2 md:flex md:flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 md:gap-5 w-full">
            {servicesList.map((item) => (
              <div
                key={item.id}
                className={`service-sticker transition-transform duration-300 hover:scale-105 z-10 w-full md:w-auto ${item.tiltClass}`}
                title={item.title}
              >
                {/* Every pill has uniform sizing, crisp black border, white fill */}
                <div className="w-full md:w-[280px] lg:w-[310px] h-[48px] sm:h-[54px] md:h-[62px] lg:h-[64px] rounded-full border-[1.5px] border-black bg-white flex items-center justify-center text-center px-2.5 sm:px-4 shadow-sm transition-colors duration-300 hover:bg-[#F9F9F9]">
                  <span 
                    className="text-[12px] xs:text-[13px] sm:text-[16px] md:text-[18px] lg:text-[20px] font-semibold text-black tracking-tight select-none whitespace-nowrap"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
