import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { randomWorksData } from '../data/randomWorksData';

gsap.registerPlugin(ScrollTrigger);

export default function MasonryWorks({ onSelectRandomWork }) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  // Entrance animation via ScrollTrigger
  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const cards = grid.querySelectorAll('.masonry-card');
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 45 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  return (
    <section
      id="random-works"
      ref={sectionRef}
      className="w-full bg-bg text-charcoal py-20 md:py-28"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-[106px] flex flex-col">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 md:mb-16 pb-2">
          <div className="flex flex-col text-left">
            <span
              className="text-base md:text-lg font-bold text-[#94A3B8] tracking-tight uppercase mb-2"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              VISUAL VAULT & EXPERIMENTS
            </span>
            <h2
              className="text-4xl sm:text-5xl md:text-7xl font-black uppercase leading-none text-charcoal tracking-tight"
              style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.05em' }}
            >
              SNAPSHOTS
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start md:self-end">
            <span
              className="font-mono text-xs md:text-sm font-bold text-[#94A3B8] uppercase tracking-widest"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {randomWorksData.length} CURATED SNAPSHOTS
            </span>
          </div>
        </div>

        {/* Masonry 2-Column Layout */}
        <div
          ref={gridRef}
          className="columns-1 md:columns-2 gap-6 md:gap-8 space-y-6 md:space-y-8"
        >
          {randomWorksData.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectRandomWork && onSelectRandomWork(item)}
              className="masonry-card break-inside-avoid group relative rounded-[20px] overflow-hidden bg-white border border-[rgba(16,16,16,0.08)] hover:shadow-md transition-all duration-500 transform-gpu hover:-translate-y-1 select-none cursor-pointer"
            >
              {/* Image Container with Inset Frame */}
              <div className="p-2 w-full">
                <div 
                  className={`w-full ${item.aspect} overflow-hidden rounded-[14px] relative`}
                  style={{ backgroundColor: item.bg || '#101010' }}
                >
                  {item.video ? (
                    <video
                      src={item.video}
                      poster={item.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className={`w-full h-full ${item.objectFit === 'contain' ? 'object-contain p-4' : 'object-cover'} transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105`}
                    />
                  ) : (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full ${item.objectFit === 'contain' ? 'object-contain p-4' : 'object-cover'} transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105`}
                    />
                  )}

                  {/* Top Tag Pill */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10 shadow-sm">
                      {item.tag}
                    </span>
                  </div>

                  {/* Zoom Indicator Badge on Hover */}
                  <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/20 shadow-md flex items-center gap-1.5">
                      <span>ZOOM</span>
                      <span>⤢</span>
                    </span>
                  </div>

                  {/* Hover Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left pointer-events-none">
                    <span className="font-mono text-[10px] text-[#0012ff] bg-white px-2 py-0.5 rounded-full font-bold uppercase tracking-widest self-start mb-2">
                      {item.category}
                    </span>
                    <h4 className="font-sans font-black text-lg text-white uppercase tracking-tight leading-snug">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs text-white/80 font-medium leading-relaxed line-clamp-2 mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Metadata Info */}
              <div className="flex justify-between items-center px-5 py-4 border-t border-[rgba(16,16,16,0.06)] bg-white">
                <div className="flex flex-col text-left">
                  <h4
                    className="font-sans font-bold text-sm text-charcoal uppercase tracking-tight group-hover:text-[#0012ff] transition-colors"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {item.title}
                  </h4>
                  <span className="font-mono text-[10px] text-[#94A3B8] uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#94A3B8]">
                    {item.year}
                  </span>
                  <span className="w-6 h-6 rounded-full bg-[rgba(16,16,16,0.04)] group-hover:bg-[#0012ff] group-hover:text-white flex items-center justify-center text-[10px] text-charcoal transition-all duration-300 font-mono">
                    ⤢
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
