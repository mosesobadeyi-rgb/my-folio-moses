import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import About from './About';
import ProfileLampSwitch from './ProfileLampSwitch';
import heroAvatar from '../assets/hero-avatar-pure.webp';

const CLIENTS_LIST = [
  { name: 'Altruiso', icon: '/clients/altruiso-16.svg', iconUrl: '/clients/altruiso-icon.svg', category: 'Website · Branding · FinTech', url: 'https://altruiso.com' },
  { name: 'swingtradefxacademy', icon: '/clients/swingtradefx-16.svg', iconUrl: '/clients/swingtradefx-icon.svg', category: 'Fintech · Edtech · Dashboard', url: 'https://swingtradefxacademy.com' },
  { name: 'Academun', icon: '/clients/academun-16.svg', iconUrl: '/clients/academun-icon.svg', category: 'EdTech · SaaS', url: 'https://academun.com' },
  { name: 'Cromur', icon: '/clients/cromur-16.svg', iconUrl: '/clients/cromur-icon.svg', category: 'B2C SaaS', url: 'https://cromur.com' },
  { name: 'Caliber', icon: '/clients/caliber-16.svg', iconUrl: '/clients/caliber-icon.svg', category: 'AIO SEO · SaaS · Analytics' },
  { name: 'Kentro', icon: '/clients/kentro-16.svg', iconUrl: '/clients/kentro-icon.svg', category: 'Email Finder · Lead Outreach · B2B SaaS', url: 'https://kentro.com' },
  { name: 'Kloow', icon: '/clients/kloow-16.svg', iconUrl: '/clients/kloow-icon.svg', category: 'SEO Tools · SaaS', url: 'https://kloow.com' },
  { name: 'Vangoq', icon: '/clients/vangoq-16.svg', iconUrl: '/clients/vangoq-icon.svg', category: 'Generative AI · Creative Tools' },
  { name: 'Vowl', icon: '/clients/vowl-16.svg', iconUrl: '/clients/vowl-icon.svg', category: 'EdTech · Gamified Learning' },
  { name: 'MarketingMonster', icon: '/clients/mm-16.svg', iconUrl: '/clients/mm-icon.svg', category: 'SEO Tools · Subscriptions · SaaS', url: 'https://marketingmonster.io' },
  { name: 'Movix', icon: '/clients/movix-16.svg', iconUrl: '/clients/movix-icon.svg', category: 'Media · Streaming · Product' },
];

export default function Hero() {
  const contentRef = useRef(null);
  const logoRef = useRef(null);
  const [activeClientIndex, setActiveClientIndex] = useState(0);
  const [isClientHovered, setIsClientHovered] = useState(false);

  // Interval timer of 4 seconds (4000ms) to cycle through individual clients (pauses when hovered)
  useEffect(() => {
    if (isClientHovered) return;
    const timer = setInterval(() => {
      setActiveClientIndex((prev) => (prev + 1) % CLIENTS_LIST.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isClientHovered]);

  const clientLinkRef = useRef(null);
  const [clientPlacement, setClientPlacement] = useState('top');

  const updateClientPlacement = () => {
    if (clientLinkRef.current) {
      const rect = clientLinkRef.current.getBoundingClientRect();
      // If client link is within 145px of the viewport top, pop to bottom to avoid clipping
      if (rect.top < 145) {
        setClientPlacement('bottom');
      } else {
        setClientPlacement('top');
      }
    }
  };

  useEffect(() => {
    if (!isClientHovered) return;
    const handleScroll = () => updateClientPlacement();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isClientHovered]);

  const currentClient = CLIENTS_LIST[activeClientIndex];

  // GSAP animations for entrance
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const revealHero = () => {
      const avatarTarget = content.querySelector("#hero-target-avatar");
      if (avatarTarget) {
        gsap.set(avatarTarget, { opacity: 1, clearProps: "opacity" });
        avatarTarget.style.opacity = '1';
      }
      const textCta = content.querySelector("#hero-text-cta");
      if (textCta) gsap.set(textCta, { clearProps: "transform,opacity" });
      const clients = content.querySelectorAll(".hero-clients-item");
      if (clients.length) clients.forEach((el) => gsap.set(el, { clearProps: "transform,opacity" }));
      const fadeEls = content.querySelectorAll(".hero-fade");
      fadeEls.forEach((el) => gsap.set(el, { opacity: 1, clearProps: "transform" }));
    };

    // On initial page load, only stage elements to 0 if Home is the initial preloader target
    if (!window.__hasIntroLoaded) {
      const hash = window.location.hash.replace(/^#/, '');
      const isHomeInitial = !hash || hash === 'home';

      if (isHomeInitial) {
        const avatarTarget = content.querySelector("#hero-target-avatar");
        if (avatarTarget) gsap.set(avatarTarget, { opacity: 0 });
        const textCta = content.querySelector("#hero-text-cta");
        if (textCta) gsap.set(textCta, { opacity: 0, y: 24 });
        const clients = content.querySelectorAll(".hero-clients-item");
        if (clients.length) clients.forEach((el) => gsap.set(el, { opacity: 0, y: 24 }));
      } else {
        // If loading another screen initially (e.g. About or Work), ensure home avatar is ready at opacity 1
        const avatarTarget = content.querySelector("#hero-target-avatar");
        if (avatarTarget) {
          gsap.set(avatarTarget, { opacity: 1, clearProps: "opacity" });
          avatarTarget.style.opacity = '1';
        }
      }

      window.addEventListener("introComplete", revealHero);
      window.addEventListener("revealHero", revealHero);
      return () => {
        window.removeEventListener("introComplete", revealHero);
        window.removeEventListener("revealHero", revealHero);
      };
    }

    revealHero();

    const ctx = gsap.context(() => {
      const fadeEls = content.querySelectorAll('.hero-fade');
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(fadeEls,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 1.0, stagger: 0.1 },
        0.2
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      className="relative flex flex-col justify-start items-center bg-[#FFFFFF] text-charcoal overflow-visible"
    >
      {/* Hero Banner with pure white background */}
      <div
        id="hero-banner"
        className="relative flex flex-col justify-center items-center w-full pt-28 sm:pt-32 md:pt-36 lg:pt-40 pb-16 sm:pb-20 bg-[#FFFFFF]"
      >
        {/* Content Block */}
        <div ref={contentRef} className="max-w-[90rem] mx-auto flex flex-col items-center justify-center w-full px-5 sm:px-6 md:px-[40px] relative z-10">

          {/* Centered Container: keeps Avatar and Text tightly paired together in the center of Hero */}
          <div className="flex flex-col items-center justify-center w-full mx-auto">
            <div className="w-full max-w-[624px] text-left mx-auto">
              {/* About Row with Profile Image tightly beside text */}
              <div
                id="about"
                className="hero-fade flex flex-row items-start justify-start z-10 gap-3.5 sm:gap-4 md:gap-5 text-left w-full"
              >
                {/* Hero Profile Image beside the hero text */}
                <div id="hero-target-avatar" className="shrink-0 pt-1 flex flex-col items-center">
                  <img
                    src={heroAvatar}
                    alt="Moses Obadeyi Portrait"
                    width="36"
                    height="36"
                    loading="eager"
                    className="w-[36px] h-[36px] rounded-[10px] corner-apple object-cover shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:scale-105 cursor-pointer"
                    style={{ width: '36px', height: '36px', borderRadius: '10px' }}
                    fetchPriority="high"
                    decoding="async"
                  />
                  <ProfileLampSwitch />
                </div>
                {/* Left-aligned About / Bio Texts + CTA Button (aligned with Work & About hero) */}
                <div
                  id="hero-text-cta"
                  className="flex flex-col items-start gap-[18px] text-left w-full max-w-[551px] flex-1 min-w-0"
                >
                  <div className="flex flex-col items-start gap-[14px] w-full text-left">
                    {/* Eyebrow + Two-Tone Display Headline */}
                    <h1
                      className="flex flex-col items-start gap-2 w-full text-left m-0 font-normal"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      <span className="text-[15px] text-[#4B5563] font-medium leading-[1.5] tracking-[-0.01em]">
                        I’m Moses Obadeyi.
                      </span>

                      <span className="text-[24px] sm:text-[28px] font-normal leading-[1.22] tracking-[-0.028em] text-left">
                        <span className="text-black">Product &amp; UX Designer,</span>{' '}
                        <span className="text-[#8E8E93]">
                          crafting calm, thoughtful digital products built for clarity and scale.
                        </span>
                      </span>
                    </h1>

                    {/* Bio Paragraph + Client Link + Current Role */}
                    <div
                      className="max-w-[506px] text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      I’ve worked with teams at{' '}
                      {currentClient.url ? (
                        <a
                          key={currentClient.name}
                          ref={clientLinkRef}
                          href={currentClient.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onMouseEnter={() => {
                            setIsClientHovered(true);
                            updateClientPlacement();
                          }}
                          onMouseLeave={() => setIsClientHovered(false)}
                          className="group relative inline-flex items-center gap-1 align-middle mx-0.5 animate-client-swap cursor-pointer"
                          data-cursor="link"
                        >
                          <img
                            src={currentClient.icon}
                            alt={currentClient.name}
                            width="16"
                            height="16"
                            className="w-[16px] h-[16px] shrink-0 object-contain inline-block"
                          />
                          <strong className="font-semibold text-black">{currentClient.name}</strong>

                          {/* Hover Pop-up Container: Horizontal Liquid Glass Tooltip */}
                          <div
                            className={`absolute left-1/2 z-50 flex flex-col items-center select-none ${clientPlacement === 'bottom'
                              ? 'top-full mt-2 apple-liquid-popup-bottom'
                              : 'bottom-full mb-2 apple-liquid-popup-top'
                              }`}
                          >
                            <div className="frosted-glass-container inline-flex items-center gap-1.5 h-[28px] px-[10px] whitespace-nowrap">
                              <span
                                className="text-inherit font-normal text-[12px] leading-none whitespace-nowrap opacity-80"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                Open
                              </span>
                              <img
                                src={currentClient.iconUrl || currentClient.icon}
                                alt={currentClient.name}
                                width="14"
                                height="14"
                                className="w-[14px] h-[14px] shrink-0 object-contain pointer-events-none"
                                loading="eager"
                              />
                              <span
                                className="text-inherit font-medium text-[12px] leading-none whitespace-nowrap"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                {currentClient.name}
                              </span>
                            </div>
                          </div>
                        </a>
                      ) : (
                        <span
                          key={currentClient.name}
                          className="inline-flex items-center gap-1 align-middle mx-0.5 animate-client-swap cursor-default select-none"
                        >
                          <img
                            src={currentClient.icon}
                            alt={currentClient.name}
                            width="16"
                            height="16"
                            className="w-[16px] h-[16px] shrink-0 object-contain inline-block"
                          />
                          <strong className="font-semibold text-black">{currentClient.name}</strong>
                        </span>
                      )}{' '}
                      to design intuitive digital products and meaningful user experiences.
                    </div>

                    <p
                      className="max-w-[506px] text-[15px] text-[#4B5563] font-normal leading-[1.6] tracking-normal text-pretty text-left"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      Currently leading design at <strong className="font-semibold text-black">Ascension Africa</strong>.
                    </p>
                  </div>

                  {/* About CTA Button */}
                  <About />
                </div>
              </div>
            </div>
          </div>

          {/* Clients temporarily hidden per request */}
          {false && (
            <>
              {/* Desktop: Static 2-Row Client Logos Badge with Inter Headline */}
              <div
                id="hero-clients-desktop"
                className="hero-clients-item hidden lg:flex flex-col items-start shrink-0 justify-end pt-1 lg:pt-1.5 w-full max-w-[448px]"
              >
                <div
                  className="text-[18px] font-bold uppercase leading-none tracking-tight text-charcoal mb-5"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 700 }}
                >
                  CLIENTS
                </div>
                <img
                  src="/clients-desktop-logos.svg?v=1"
                  alt="Clients"
                  width="448"
                  height="154"
                  className="w-full max-w-[448px] h-auto object-contain select-none pointer-events-none"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Mobile / Tablet (< lg): Infinite Single-Row Carousel with Inter Headline */}
              <div
                id="hero-clients-mobile"
                className="hero-clients-item block lg:hidden w-full pt-4 sm:pt-6 pb-0"
              >
                <div
                  className="text-[18px] font-bold uppercase leading-none tracking-tight text-charcoal mb-[16px] sm:mb-[18px]"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: '18px', fontWeight: 700 }}
                >
                  CLIENTS
                </div>
                <div className="relative -mx-5 sm:-mx-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                  <div className="animate-clients-marquee flex items-center">
                    <img
                      src="/clients-row.svg?v=1"
                      alt="Clients"
                      width="960"
                      height="64"
                      className="h-[72px] sm:h-[80px] w-auto max-w-none shrink-0 select-none pointer-events-none"
                      loading="eager"
                    />
                    <img
                      src="/clients-row.svg?v=1"
                      alt=""
                      width="960"
                      height="64"
                      aria-hidden="true"
                      className="h-[72px] sm:h-[80px] w-auto max-w-none shrink-0 select-none pointer-events-none"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </section>
  );
}
