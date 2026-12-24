import { useEffect, useRef, useState } from 'react';
import gsapCore from 'gsap';
import Footer from './Footer';
import { SCREEN_PHYSICS_IN, SCREEN_PHYSICS_OUT, SPRING_SETTLE, CONTENT_PHYSICS_IN } from '../utils/physics';

const servicesList = [
  {
    num: "01",
    title: "UI/UX DESIGN",
    description: "Designing seamless user journeys, detailed interactive mockups, and luxury digital product prototypes.",
    deliverables: ["User Flow Hierarchies", "Figma Component Libraries", "High-Fi Clickable Mockups", "Interactive Emulators"],
    process: ["User Context Analysis", "Wireframing Flows", "Interface Composition", "Prototype Iteration"],
    priceRange: "$3,000 to $8,000",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&q=80&w=800"
  },
  {
    num: "02",
    title: "WEB DESIGN",
    description: "Creating premium digital spaces that balance high-end editorial typography with dynamic layout geometry.",
    deliverables: ["Editorial Layout Systems", "Responsive Grid Design", "Interactive Wireframing", "Asset Optimization"],
    process: ["Discovery Mapping", "Styling Prototyping", "Design Finalization", "Asset Package Export"],
    priceRange: "$2,500 to $6,000",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800"
  },
  {
    num: "03",
    title: "PRODUCT & APP DESIGN",
    description: "Engineering tailored mobile interfaces, digital product architectures, and cohesive cross-platform layouts.",
    deliverables: ["App Screen Prototypes", "Design Tokens Schema", "Micro-interaction Mockups", "Design System Hand-offs"],
    process: ["Feature Architecture Mapping", "Interface Wireframing", "Visual System Design", "Dev Hand-off Package"],
    priceRange: "$4,000 to $12,000",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800"
  },
  {
    num: "04",
    title: "NO CODE DEVELOPMENT",
    description: "Building powerful visual web experiences, Webflow systems, Framer sites, and automated digital platforms without complex codebases.",
    deliverables: ["Webflow Site Builds", "Framer Interactive Components", "CMS Architecture Config", "Third-party Automation Integrations"],
    process: ["Visual Mapping", "CMS Schema Design", "Visual Component Build", "Launch & Hand-off"],
    priceRange: "$2,000 to $6,000",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800"
  },
  {
    num: "05",
    title: "AI ENGINEERING",
    description: "Architecting intelligent digital solutions, AI agent workflows, generative interfaces, modern full-stack architectures, and production-ready applications.",
    deliverables: ["AI Workflow & Agent Integration", "Production-Ready Full-Stack Code", "Modern React & Python Pipelines", "Custom Generative Web Interfaces"],
    process: ["AI Systems Mapping", "Model & API Integration", "Interface Implementation", "Performance & Accuracy Tuning"],
    priceRange: "$3,500 to $10,000",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
  },
  {
    num: "06",
    title: "MOTION DESIGN",
    description: "Engineering fluid micro-interactions, 3D physics, kinetic typography, and immersive transition choreographies.",
    deliverables: ["Kinetic Brand Systems", "Micro-interaction Physics", "Lottie & Rive Animations", "Interactive Web Choreography"],
    process: ["Motion Concept Exploration", "Timing & Easing Curves", "Interactive Prototyping", "Asset Code Optimization"],
    priceRange: "$2,500 to $7,000",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
  }
];

export default function ServicePage({ isOpen, onClose, onOpenPage }) {
  const containerRef = useRef(null);
  const heroTitleRef = useRef(null);
  const [hoveredService, setHoveredService] = useState(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (isOpen) {
      gsapCore.fromTo(el,
        { y: 0, scale: 0.96, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.85, ease: SCREEN_PHYSICS_IN, transformOrigin: 'center center' }
      );

      if (heroTitleRef.current) {
        gsapCore.fromTo(heroTitleRef.current,
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, delay: 0.2, ease: CONTENT_PHYSICS_IN }
        );
      }

      const childElements = el.querySelectorAll('.flex-col > .grid');
      if (childElements.length > 0) {
        gsapCore.fromTo(childElements,
          { y: 35, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.75, delay: 0.25, stagger: 0.08, ease: CONTENT_PHYSICS_IN }
        );
      }
    } else {
      gsapCore.to(el, {
        y: 0,
        scale: 0.96,
        opacity: 0,
        duration: 0.55,
        ease: SCREEN_PHYSICS_OUT,
        transformOrigin: 'center center',
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      data-lenis-prevent
      className="fixed inset-0 w-full h-full bg-[#F7F7F7] z-50 overflow-y-auto flex flex-col justify-start text-charcoal font-sans"
    >
      <div className="max-w-[90rem] w-full mx-auto flex flex-col gap-12 md:gap-16 px-5 sm:px-6 md:px-[106px] pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-16">
        
        {/* Hero Section (24px left-aligned on mobile, 40px centered on desktop) */}
        <div className="flex flex-col items-start justify-start text-left md:items-center md:justify-center md:text-center w-full max-w-5xl md:mx-auto pt-0 pb-12 md:pb-20 gap-6 md:gap-8">
          <h1
            ref={heroTitleRef}
            className="text-[24px] md:text-[40px] font-black uppercase text-charcoal leading-[1.2] md:leading-[1.15] tracking-tight text-left md:text-center break-words"
            style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.04em' }}
          >
            TRANSFORMING COMPLEX IDEAS INTO BEAUTIFUL, USER-CENTERED DIGITAL EXPERIENCES THAT HELP BUSINESSES GROW, DELIGHT CUSTOMERS, AND STAY AHEAD IN A COMPETITIVE DIGITAL WORLD.
          </h1>
        </div>

        {/* Services Stack */}
        <div className="flex flex-col gap-16 mt-4">
          {servicesList.map((service) => (
            <div
              key={service.num}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 border-b border-[rgba(16,16,16,0.08)] pb-12 items-start group/service transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.015] hover:-translate-y-1"
              onMouseEnter={() => setHoveredService(service.num)}
              onMouseLeave={() => setHoveredService(null)}
            >
              {/* Left Column: Number & Title (Col span 4) */}
              <div className="lg:col-span-4 flex gap-4 items-start text-left">
                <span className="font-mono text-sm text-[#0012ff] bg-[rgba(0,18,255,0.05)] border border-[rgba(0,18,255,0.15)] w-9 h-9 rounded-full flex items-center justify-center font-bold shrink-0 mt-1 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/service:scale-110">
                  {service.num}
                </span>
                <div className="flex flex-col gap-2">
                  <h3
                    className="text-2xl md:text-3xl font-black uppercase text-charcoal tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/service:translate-x-1"
                    style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.04em' }}
                  >
                    {service.title}
                  </h3>
                  <span className="font-mono text-[14px] text-muted uppercase font-semibold">
                    Pricing: {service.priceRange} Est.
                  </span>
                </div>
              </div>

              {/* Center Column: Description & Deliverables (Col span 4) */}
              <div className="lg:col-span-4 flex flex-col gap-6 text-left">
                <p 
                  className="text-sm md:text-base leading-relaxed text-charcoal font-bold uppercase tracking-tight"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {service.description}
                </p>
                <div className="flex flex-col gap-3">
                  <h3 
                    className="text-base md:text-lg font-bold text-[#94A3B8] tracking-tight uppercase"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    CORE DELIVERABLES
                  </h3>
                  <ul className="flex flex-col gap-2 font-sans text-sm md:text-base font-bold text-charcoal leading-snug uppercase">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 hover:text-[#0012ff] transition-colors duration-300 cursor-default">
                        <span className="w-1.5 h-1.5 bg-[#0012ff] rounded-full shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hover Image — appears below deliverables on hover */}
                <div
                  className="w-full aspect-[16/10] overflow-hidden rounded-[12px] border border-[rgba(16,16,16,0.08)] transition-all duration-600 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                  style={{
                    maxHeight: hoveredService === service.num ? '300px' : '0px',
                    opacity: hoveredService === service.num ? 1 : 0,
                    marginTop: hoveredService === service.num ? '8px' : '0px',
                    borderWidth: hoveredService === service.num ? '1px' : '0px',
                    transform: hoveredService === service.num ? 'scale(1)' : 'scale(0.95)',
                  }}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105"
                  />
                </div>
              </div>

              {/* Right Column: Workflow Steps (Col span 4) */}
              <div className="lg:col-span-4 flex flex-col gap-6 text-left lg:border-l lg:border-[rgba(16,16,16,0.08)] lg:pl-10">
                <h3 
                  className="text-base md:text-lg font-bold text-[#94A3B8] tracking-tight uppercase"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  WORKFLOW PIPELINE
                </h3>
                <div className="flex flex-col gap-4">
                  {service.process.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-3 font-sans uppercase">
                      <span className="font-mono text-xs text-[#0012ff] bg-[rgba(0,18,255,0.05)] border border-[rgba(0,18,255,0.15)] w-7 h-7 rounded-full flex items-center justify-center font-bold shrink-0">
                        {idx + 1}
                      </span>
                      <span 
                        className="text-sm md:text-base font-bold text-charcoal tracking-tight"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
      <Footer onOpenPage={onOpenPage} />
    </div>
  );
}
