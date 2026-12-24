import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const serviceTags = [
  "ART DIRECTION",
  "ARCHITECTURE & INTERIOR",
  "CREATIVE TECH",
  "EDITORIAL & TYPOGRAPHY",
  "VISUAL IDENTITY"
];

const budgetBrackets = [
  { label: "$10K - $20K", value: 0 },
  { label: "$20K - $50K", value: 1 },
  { label: "$50K - $100K", value: 2 },
  { label: "$100K - $250K", value: 3 },
  { label: "$250K+", value: 4 }
];

export default function Contact() {
  const [selectedServices, setSelectedServices] = useState([]);
  const [budgetIndex, setBudgetIndex] = useState(1);
  const [formState, setFormState] = useState({ name: '', email: '', details: '' });
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const formRef = useRef(null);

  const toggleService = (tag) => {
    if (selectedServices.includes(tag)) {
      setSelectedServices(selectedServices.filter(s => s !== tag));
    } else {
      setSelectedServices([...selectedServices, tag]);
    }
  };

  const handleInputChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', details: '' });
      setSelectedServices([]);
      setBudgetIndex(1);
    }, 4000);
  };

  // ScrollTrigger entrance animations
  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const form = formRef.current;
    if (!section || !header || !form) return;

    gsap.fromTo(header,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' }
      }
    );

    const formChildren = form.querySelectorAll('.form-reveal');
    gsap.fromTo(formChildren,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: form, start: 'top 80%', toggleActions: 'play none none none' }
      }
    );

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="w-full py-20 md:py-32 bg-bg text-charcoal"
    >
      <div className="max-w-[90rem] mx-auto px-5 sm:px-6 md:px-[106px] flex flex-col">
        {/* Section Header */}
        <div ref={headerRef} className="flex justify-between items-end border-b border-border pb-6 mb-16 md:mb-24 opacity-0">
        <div className="flex flex-col gap-2">
          <h3 
            className="text-base md:text-lg font-bold text-[#94A3B8] tracking-tight uppercase"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            PROJECT INQUIRY
          </h3>
          <h2 className="text-4xl md:text-6xl font-black uppercase text-charcoal"
            style={{ letterSpacing: '-0.05em', fontFamily: 'var(--font-sans)' }}
          >
            START A COLLABORATION
          </h2>
        </div>
        <span className="font-sans text-xs md:text-sm font-bold text-charcoal uppercase tracking-widest hidden md:inline" style={{ fontFamily: 'var(--font-sans)' }}>
          DIRECT CHANNELS OPEN
        </span>
      </div>

      {/* Inquiry Form */}
      <div ref={formRef} className="max-w-5xl mx-auto text-center">
        <form onSubmit={handleSubmit} className="flex flex-col gap-16">

          {/* Name & Email */}
          <div className="form-reveal grid grid-cols-1 md:grid-cols-2 gap-12 opacity-0">
            <div className="relative group">
              <input
                required
                type="text"
                name="name"
                value={formState.name}
                onChange={handleInputChange}
                className="w-full bg-transparent border-b border-border py-4 focus:outline-none focus:border-charcoal font-bold transition-colors duration-300 text-center"
                style={{ fontSize: '18px' }}
                placeholder="YOUR NAME *"
              />
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-charcoal group-focus-within:w-full transition-all duration-500" />
            </div>
            <div className="relative group">
              <input
                required
                type="email"
                name="email"
                value={formState.email}
                onChange={handleInputChange}
                className="w-full bg-transparent border-b border-border py-4 focus:outline-none focus:border-charcoal font-bold transition-colors duration-300 text-center"
                style={{ fontSize: '18px' }}
                placeholder="YOUR EMAIL *"
              />
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-charcoal group-focus-within:w-full transition-all duration-500" />
            </div>
          </div>

          {/* Service Tags */}
          <div className="form-reveal flex flex-col gap-4 opacity-0">
            <span className="font-mono text-[9px] tracking-widest text-muted uppercase">
              SELECT SERVICES
            </span>
            <div className="flex flex-wrap gap-3">
              {serviceTags.map((tag) => {
                const isSelected = selectedServices.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleService(tag)}
                    className={`px-5 py-3 rounded-full border text-xs font-mono tracking-wider transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "bg-charcoal border-charcoal text-bg"
                        : "border-border text-charcoal hover:border-charcoal"
                    }`}
                    data-cursor="link"
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget Slider */}
          <div className="form-reveal flex flex-col gap-6 opacity-0">
            <div className="flex justify-between items-center">
              <span className="font-mono text-[9px] tracking-widest text-muted uppercase">
                ESTIMATED BUDGET
              </span>
              <span className="font-bold text-charcoal tracking-widest" style={{ fontSize: '18px', fontFamily: 'var(--font-sans)' }}>
                {budgetBrackets[budgetIndex].label}
              </span>
            </div>
            <div className="relative pt-4 px-2">
              <input
                type="range"
                min="0"
                max={budgetBrackets.length - 1}
                step="1"
                value={budgetIndex}
                onChange={(e) => setBudgetIndex(parseInt(e.target.value))}
                className="budget-slider w-full h-[2px] bg-border rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-0"
              />
              <div className="flex justify-between mt-4">
                {budgetBrackets.map((bracket, i) => (
                  <span
                    key={bracket.value}
                    className={`font-bold transition-all duration-300 ${
                      budgetIndex === i ? 'text-charcoal opacity-100' : 'text-muted opacity-40'
                    }`}
                    style={{ fontSize: '18px', fontFamily: 'var(--font-sans)' }}
                  >
                    {bracket.label.replace(' - ', '-')}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Project Details */}
          <div className="form-reveal relative group opacity-0">
            <textarea
              name="details"
              value={formState.details}
              onChange={handleInputChange}
              rows="4"
              className="w-full bg-transparent border-b border-border py-4 focus:outline-none focus:border-charcoal text-base font-light resize-none transition-colors duration-300"
              placeholder="TELL US ABOUT THE PROJECT DETAILS..."
            />
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-charcoal group-focus-within:w-full transition-all duration-500" />
          </div>

          {/* Submit */}
          <div className="form-reveal flex justify-start opacity-0">
            <button
              type="submit"
              disabled={submitted}
              className={`relative overflow-hidden inline-flex items-center justify-center px-12 py-5 rounded-full border border-charcoal bg-charcoal text-bg transition-colors duration-500 font-mono text-xs tracking-widest font-bold cursor-pointer opacity-70 hover:opacity-100 ${
                submitted ? 'opacity-50 pointer-events-none' : ''
              }`}
              data-cursor="link"
              data-magnetic
            >
              {submitted ? "INQUIRY SENT SUCCESSFULLY" : "SUBMIT INQUIRY"}
            </button>
          </div>
        </form>
        </div>
      </div>
    </section>
  );
}
