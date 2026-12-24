import { useState } from 'react';

export const CLIENTS = [
  {
    id: 'cromur',
    name: 'Cromur',
    category: 'B2C SaaS',
    logoUrl: '/clients/cromur.svg',
    iconUrl: '/clients/cromur-icon.svg',
    websiteUrl: 'https://cromur.com',
  },
  {
    id: 'academun',
    name: 'Academun',
    category: 'EdTech · SaaS',
    logoUrl: '/clients/academun.svg',
    iconUrl: '/clients/academun-icon.svg',
    websiteUrl: 'https://academun.com',
  },
  {
    id: 'kloow',
    name: 'Kloow',
    category: 'B2C SaaS',
    logoUrl: '/clients/kloow.svg',
    iconUrl: '/clients/kloow-icon.svg',
    websiteUrl: 'https://kloow.com',
  },
  {
    id: 'kentro',
    name: 'Kentro',
    category: 'Website',
    logoUrl: '/clients/kentro.svg',
    iconUrl: '/clients/kentro-icon.svg',
    websiteUrl: 'https://kentro.com',
  },
  {
    id: 'caliber',
    name: 'Caliber',
    category: 'Website',
    logoUrl: '/clients/caliber.svg',
    iconUrl: '/clients/caliber-icon.svg',
  },
  {
    id: 'vangoq',
    name: 'Vangoq',
    category: 'Website',
    logoUrl: '/clients/vangoq.svg',
    iconUrl: '/clients/vangoq-icon.svg',
  },
  {
    id: 'vowl',
    name: 'Vowl',
    category: 'Website',
    logoUrl: '/clients/vowl.svg',
    iconUrl: '/clients/vowl-icon.svg',
  },
  {
    id: 'mm',
    name: 'MarketingMonster',
    category: 'Website',
    logoUrl: '/clients/mm.svg',
    iconUrl: '/clients/mm-icon.svg',
    websiteUrl: 'https://marketingmonster.io',
  },
];

// Reusable Hover Popover Card component matching the uploaded design
function ClientTooltipCard({ client, className = '', style = {} }) {
  if (!client) return null;

  return (
    <div 
      className={`flex flex-col items-center pointer-events-auto select-none ${className}`}
      style={style}
    >
      {/* Dark Frosted Blur Glass Card */}
      <div className="frosted-glass-container w-[210px] sm:w-[220px] rounded-[10px] px-5 py-5 flex flex-col items-center text-center">
        {/* Logo Icon */}
        <div className="w-10 h-10 flex items-center justify-center mb-2.5">
          <img
            src={client.iconUrl || client.logoUrl || client.icon}
            alt={client.name}
            width="40"
            height="40"
            className="w-full h-full object-contain pointer-events-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
            loading="eager"
          />
        </div>

        {/* Client Name */}
        <div 
          className="text-white font-semibold text-[16px] leading-tight"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {client.name}
        </div>

        {/* Subtitle / Category */}
        <div 
          className="text-[#9CA3AF] font-normal text-[13.5px] leading-tight mt-1"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {client.category || 'Website'}
        </div>
      </div>

      {/* Floating Pill Button */}
      {client.websiteUrl ? (
        <a
          href={client.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="mt-2.5 px-6 py-2 bg-[#F0F0F2] hover:bg-white text-[#1F1F1F] font-normal text-[13px] rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.08)] border border-black/[0.04] transition-all duration-200 cursor-pointer active:scale-95 whitespace-nowrap inline-flex items-center justify-center"
          style={{ fontFamily: "'Inter', sans-serif" }}
          data-cursor="link"
        >
          Visit website
        </a>
      ) : (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            const target = document.querySelector('#work') || document.querySelector('#works');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
          }}
          className="mt-2.5 px-6 py-2 bg-[#F0F0F2] hover:bg-white text-[#1F1F1F] font-normal text-[13px] rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.08)] border border-black/[0.04] transition-all duration-200 cursor-pointer active:scale-95 whitespace-nowrap"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          See details
        </button>
      )}
    </div>
  );
}

export default function ClientBadges() {
  const [activeMobileClient, setActiveMobileClient] = useState(null);

  const row1 = CLIENTS.slice(0, 4);
  const row2 = CLIENTS.slice(4, 8);

  return (
    <div className="w-full">
      {/* ======================================================== */}
      {/* DESKTOP VIEWPORT (lg:): Static 2-Row Layout with Popover */}
      {/* ======================================================== */}
      <div className="hidden lg:flex flex-col items-start w-full max-w-[448px] select-none relative pt-1">
        {/* CLIENTS Headline */}
        <div 
          className="text-[13px] font-bold tracking-[0.2em] text-[#4B4C3A] uppercase mb-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          CLIENTS
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-4 gap-3 w-full items-center justify-items-center relative z-20">
          {row1.map((client, index) => {
            // Anchor tooltips near edges so they stay within bounds
            const alignClass = 
              index === 0 ? 'left-[-15px] -translate-x-0' :
              index === 3 ? 'right-[-15px] translate-x-0' :
              'left-1/2 -translate-x-1/2';

            const hasLink = Boolean(client.websiteUrl);

            return (
              <div 
                key={client.id}
                className={`relative group/logo flex flex-col items-center justify-center p-1.5 transition-transform duration-200 ${hasLink ? 'cursor-pointer hover:scale-105' : 'cursor-default'}`}
              >
                {/* Logo Image */}
                <img
                  src={client.logoUrl}
                  alt={client.name}
                  width="76"
                  height="64"
                  className="w-[76px] h-[64px] object-contain pointer-events-none"
                  loading="lazy"
                />

                {/* Popover Card - Only for clients with linked website */}
                {hasLink && (
                  <div className={`absolute bottom-[calc(100%+12px)] ${alignClass} z-50 pointer-events-none group-hover/logo:pointer-events-auto opacity-0 group-hover/logo:opacity-100 scale-95 group-hover/logo:scale-100 translate-y-2 group-hover/logo:translate-y-0 transition-all duration-200 ease-out`}>
                    <ClientTooltipCard client={client} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-4 gap-3 w-full items-center justify-items-center mt-7 relative z-10">
          {row2.map((client, index) => {
            const alignClass = 
              index === 0 ? 'left-[-15px] -translate-x-0' :
              index === 3 ? 'right-[-15px] translate-x-0' :
              'left-1/2 -translate-x-1/2';
            const hasLink = Boolean(client.websiteUrl);

            return (
              <div 
                key={client.id}
                className={`relative group/logo flex flex-col items-center justify-center p-1.5 transition-transform duration-200 ${hasLink ? 'cursor-pointer hover:scale-105' : 'cursor-default'}`}
              >
                {/* Logo Image */}
                <img
                  src={client.logoUrl}
                  alt={client.name}
                  width="76"
                  height="64"
                  className="w-[76px] h-[64px] object-contain pointer-events-none"
                  loading="lazy"
                />

                {/* Popover Card - Only for clients with linked website */}
                {hasLink && (
                  <div className={`absolute bottom-[calc(100%+12px)] ${alignClass} z-50 pointer-events-none group-hover/logo:pointer-events-auto opacity-0 group-hover/logo:opacity-100 scale-95 group-hover/logo:scale-100 translate-y-2 group-hover/logo:translate-y-0 transition-all duration-200 ease-out`}>
                    <ClientTooltipCard client={client} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ======================================================== */}
      {/* MOBILE VIEWPORT (< lg): Single-Row Infinite Carousel     */}
      {/* ======================================================== */}
      <div className="block lg:hidden w-full pt-4 sm:pt-6 pb-2 relative">
        {/* CLIENTS Headline */}
        <div className="flex items-center justify-between mb-[16px] sm:mb-[18px]">
          <div 
            className="text-[14px] sm:text-[15px] font-bold tracking-[0.2em] text-[#4B4C3A] uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            CLIENTS
          </div>

          {/* If a client is active on mobile, show quick tap to dismiss */}
          {activeMobileClient && (
            <button
              type="button"
              onClick={() => setActiveMobileClient(null)}
              className="text-[12px] text-[#8A8A8A] hover:text-black font-mono transition-colors"
            >
              [close]
            </button>
          )}
        </div>

        {/* Mobile Floating Popover (displays unclipped directly above or centered over the carousel) */}
        {activeMobileClient && (
          <div className="relative w-full flex justify-center mb-4 animate-in fade-in zoom-in-95 duration-200">
            <ClientTooltipCard client={activeMobileClient} />
          </div>
        )}

        {/* Infinite Moving Single-Row Marquee */}
        <div className="relative -mx-5 sm:-mx-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-clients-marquee flex items-center">
            {/* First Set of 8 Logos */}
            <div className="flex items-center shrink-0">
              {CLIENTS.map((client) => {
                const hasLink = Boolean(client.websiteUrl);
                return (
                  <div
                    key={`track1-${client.id}`}
                    onClick={() => {
                      if (!hasLink) return;
                      setActiveMobileClient(activeMobileClient?.id === client.id ? null : client);
                    }}
                    onMouseEnter={() => {
                      if (hasLink) setActiveMobileClient(client);
                    }}
                    className={`px-3 sm:px-4 transition-transform duration-200 ${hasLink ? 'cursor-pointer hover:scale-110 active:scale-95' : 'cursor-default'}`}
                  >
                    <img
                      src={client.logoUrl}
                      alt={client.name}
                      width="76"
                      height="64"
                      className="h-[72px] sm:h-[80px] w-auto max-w-none shrink-0 select-none pointer-events-none"
                      loading="eager"
                    />
                  </div>
                );
              })}
            </div>

            {/* Second Set of 8 Logos (Duplicate for seamless 50% infinite mirror) */}
            <div className="flex items-center shrink-0" aria-hidden="true">
              {CLIENTS.map((client) => {
                const hasLink = Boolean(client.websiteUrl);
                return (
                  <div
                    key={`track2-${client.id}`}
                    onClick={() => {
                      if (!hasLink) return;
                      setActiveMobileClient(activeMobileClient?.id === client.id ? null : client);
                    }}
                    onMouseEnter={() => {
                      if (hasLink) setActiveMobileClient(client);
                    }}
                    className={`px-3 sm:px-4 transition-transform duration-200 ${hasLink ? 'cursor-pointer hover:scale-110 active:scale-95' : 'cursor-default'}`}
                  >
                    <img
                      src={client.logoUrl}
                      alt=""
                      width="76"
                      height="64"
                      className="h-[72px] sm:h-[80px] w-auto max-w-none shrink-0 select-none pointer-events-none"
                      loading="eager"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
