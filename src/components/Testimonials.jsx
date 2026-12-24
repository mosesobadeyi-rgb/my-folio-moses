import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: "client-1",
    clientName: "FAHED HUSSAIN",
    role: "FOUNDER",
    company: "DIGITIZING PROS",
    scope: "DIGITIZING PROS, FOUNDER",
    tag: "01 / WEB PLATFORM",
    quote: "WORKING WITH MOSES WAS SUCH A GREAT EXPERIENCE. FROM THE START, HE REALLY TOOK THE TIME TO UNDERSTAND WHAT I NEEDED AND TURNED MY ROUGH IDEAS INTO A CLEAN, USER FRIENDLY, AND MODERN DESIGN. WHAT STOOD OUT MOST WAS HOW EASY IT WAS TO COMMUNICATE. HE WAS ALWAYS QUICK TO RESPOND, OPEN TO FEEDBACK, AND OFTEN CAME UP WITH SUGGESTIONS I HAD NOT EVEN THOUGHT OF, BUT THAT MADE EVERYTHING BETTER. HE MET ALL DEADLINES AND WENT ABOVE AND BEYOND FOR MY PROJECT. IF YOU WANT A MODERN AND PROFESSIONAL UX UI DESIGN FOR YOUR WEBSITE, I WOULD RECOMMEND WORKING WITH MOSES."
  },
  {
    id: "client-2",
    clientName: "EDGARD MAMANI COSI",
    role: "FOUNDER",
    company: "ACADEMUN",
    scope: "ACADEMUN, FOUNDER",
    tag: "02 / EDTECH PLATFORM",
    quote: "MOSES WAS A FANTASTIC DESIGNER TO WORK WITH! HE WAS PROFESSIONAL, ALWAYS QUICK TO RESPOND, AND DELIVERED HIGH QUALITY DESIGNS THAT REALLY NAILED WHAT WE NEEDED FOR OUR PROJECT. HIS CREATIVITY AND ATTENTION TO DETAIL MADE THE PROCESS SMOOTH AND SUCCESSFUL. WE ARE THRILLED WITH THE RESULTS AND WOULD DEFINITELY RECOMMEND HIM!"
  },
  {
    id: "client-3",
    clientName: "JAMES WHITFIELD",
    role: "PRODUCT LEAD",
    company: "NOVATECH LONDON",
    scope: "NOVATECH LONDON, PRODUCT LEAD",
    tag: "03 / PRODUCT STRATEGY",
    quote: "WORKING WITH MOSES WAS A TURNING POINT FOR OUR PRODUCT. HE UNDERSTOOD OUR USERS BEFORE WE EVEN ARTICULATED IT OURSELVES. THE UX WORK WAS SURGICAL, CLEAN, PURPOSEFUL, AND BEAUTIFULLY EXECUTED."
  }
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const ctx = gsap.context(() => {
      // Testimonial Cards Stagger Entrance
      const cards = grid.querySelectorAll('.testimonial-card');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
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
      id="testimonials"
      ref={sectionRef}
      className="w-full bg-[#FFFFFF] text-charcoal py-20 md:py-28"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-[106px] flex flex-col">
        
        {/* Section Header matching Service Heading Architecture */}
        <div className="flex flex-col items-center justify-center text-center mb-10 sm:mb-14">

          <span className="font-mono text-[11px] sm:text-[12px] tracking-[0.2em] text-[#9A9A9A] font-medium uppercase mb-1">
            05
          </span>
          <h2
            className="text-[32px] sm:text-[40px] md:text-[48px] font-black uppercase leading-none tracking-tight text-charcoal"
            style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.05em' }}
          >
            TESTIMONIALS
          </h2>

          {/* Subtle separator dot */}
          <span className="block w-[3px] h-[3px] rounded-full bg-[#999999] my-5 sm:my-6" />

          {/* Main High-Impact Statement */}
          <div className="max-w-3xl mx-auto px-4 mb-2 text-center">
            <h3
              className="font-sans font-semibold text-[15px] sm:text-[17px] md:text-[18px] uppercase text-[#6B7280] leading-[1.42] tracking-[-0.02em]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              TRUSTED BY FOUNDERS AND PRODUCT TEAMS TO DELIVER MEANINGFUL RESULTS AND THOUGHTFUL DIGITAL EXPERIENCES.
            </h3>
          </div>
        </div>

        {/* 3-Column Testimonials Grid matching Snapshots Design Style */}
        <div ref={gridRef} className="w-full grid grid-cols-1 md:grid-cols-3 border-t border-black/15">
          {testimonials.map((item, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const borderLeftClass = idx === 0 ? 'border-l md:border-l' : 'border-l md:border-l-0';
            const borderRightClass = 'border-r md:border-r';

            return (
              <div
                key={item.id}
                className={`testimonial-card group flex flex-col justify-between bg-[#FFFFFF] border-b border-black/15 ${borderLeftClass} ${borderRightClass} transition-colors duration-300 hover:bg-[#FAFAFA]`}
              >
                {/* Main Content Area */}
                <div className="p-6 sm:p-8 md:p-9 flex flex-col justify-between flex-1 gap-6">
                  {/* Top Meta Header */}
                  <div className="flex items-center justify-between border-b border-black/10 pb-4">
                    <span className="font-mono text-[10px] tracking-widest uppercase text-[#94A3B8] font-semibold">
                      {item.tag}
                    </span>
                    <span className="font-mono text-[10px] tracking-wider uppercase text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                      VERIFIED CLIENT
                    </span>
                  </div>

                  {/* Quote Body */}
                  <div className="flex-1 flex flex-col justify-start">
                    <p
                      className="font-sans text-[13px] sm:text-[14px] leading-[1.68] uppercase text-[#4B5563] font-medium tracking-tight"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  {/* Client Signature / Info */}
                  <div className="pt-4 border-t border-black/10 flex flex-col gap-0.5">
                    <h4
                      className="font-sans font-black text-base sm:text-lg uppercase text-[#101010] tracking-tight leading-tight"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {item.clientName}
                    </h4>
                    <p className="font-mono text-[11px] text-[#6B7280] uppercase tracking-normal">
                      {item.scope}
                    </p>
                  </div>
                </div>

                {/* Footer Meta Strip — Number Container with Strip Lines Underneath */}
                <div className="relative flex items-center justify-between border-t border-black/15 bg-[#F3F4F6] min-h-[50px] sm:min-h-[54px] px-3.5 py-2.5 sm:px-4 sm:py-3 overflow-hidden">
                  {/* Strip lines applied under text and numbers */}
                  <div
                    className="absolute inset-0 bg-[url('/strip-line-seamless.png')] bg-repeat bg-center mix-blend-multiply opacity-80 pointer-events-none transition-opacity duration-300 group-hover:opacity-95"
                    style={{ backgroundSize: 'auto 100%' }}
                    aria-hidden="true"
                  />

                  {/* Text on left */}
                  <div className="relative z-10 flex items-center min-w-0 pr-2">
                    <span
                      className="font-mono text-[9px] sm:text-[10px] xl:text-[11px] font-bold tracking-tight sm:tracking-normal uppercase text-[#141414] truncate"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {item.clientName} • {item.company}
                    </span>
                  </div>

                  {/* Number on right */}
                  <span
                    className="relative z-10 font-black text-2xl sm:text-3xl md:text-4xl leading-none text-[#101010] tracking-tighter shrink-0 select-none group-hover:text-[#0012ff] transition-colors duration-300 pl-2"
                    style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.05em' }}
                  >
                    {num}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
