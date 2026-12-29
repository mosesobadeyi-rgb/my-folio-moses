import heroAvatar from '../assets/hero-avatar-pure.webp';

export default function HeroTopRow({ idPrefix = 'hero', avatarId }) {
  return (
    <div className="w-full flex items-center justify-between gap-3">
      <div id={avatarId} className="shrink-0 flex items-center">
        <img
          src={heroAvatar}
          alt="Moses Obadeyi Portrait"
          width="32"
          height="32"
          loading="eager"
          className="w-[32px] h-[32px] rounded-[14px] corner-apple object-cover shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:scale-105"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className="flex items-center gap-[12px] shrink-0">
        {/* Expressive Animated Duotone Message Icon Button */}
        <a
          href="mailto:Mosesobadeyi@gmail.com"
          aria-label="Send a message"
          data-cursor="link"
          className="group sticker-icon-btn !w-[32px] !h-[32px] !rounded-[16px] shrink-0"
        >
          <span
            className="social-tooltip pointer-events-none absolute top-full right-0 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Say hello
          </span>
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="w-[20px] h-[20px] overflow-visible"
            style={{ contain: 'layout style' }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`${idPrefix}-msg-back-grad`} x1="10" y1="4" x2="22" y2="16" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FECACA" />
                <stop offset="100%" stopColor="#FCA5A5" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-msg-front-grad`} x1="5" y1="8" x2="18" y2="21" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF6B74" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
              <linearGradient id={`${idPrefix}-msg-ring-grad`} x1="2" y1="14" x2="26" y2="14" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FB7185" />
                <stop offset="50%" stopColor="#FDA4AF" />
                <stop offset="100%" stopColor="#F43F5E" />
              </linearGradient>
            </defs>

            {/* Back Orbit Arc (behind bubbles) */}
            <path
              d="M5.2 12.6C3.4 13.6 2.5 14.8 2.8 16"
              stroke={`url(#${idPrefix}-msg-ring-grad)`}
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.65"
              className="hero-msg-ring"
            />

            {/* Back Translucent Speech Bubble */}
            <g className="hero-msg-back">
              <rect
                x="10.2"
                y="5.2"
                width="12.2"
                height="10.4"
                rx="3.4"
                fill={`url(#${idPrefix}-msg-back-grad)`}
                stroke="#F87171"
                strokeWidth="0.95"
                fillOpacity="0.9"
              />
            </g>

            {/* Front Vibrant Coral Speech Bubble with Tail */}
            <g className="hero-msg-front">
              <path
                d="M9 8.6H16.2C18.1 8.6 19.6 10.1 19.6 12V15.8C19.6 17.7 18.1 19.2 16.2 19.2H12.4L9.7 21.8C9.2 22.3 8.4 21.9 8.5 21.2L8.8 19.2H8.6C6.9 19.1 5.6 17.6 5.6 15.8V12C5.6 10.1 7.1 8.6 9 8.6Z"
                fill={`url(#${idPrefix}-msg-front-grad)`}
                stroke="#DC2626"
                strokeWidth="1.05"
                strokeLinejoin="round"
              />
            </g>

            {/* Front Orbit Ring Sweeping Around the Bubbles */}
            <path
              d="M4.8 12.8C2.4 14.1 2.2 16.3 4.8 17.6C8.2 19.3 15.8 19.7 21.1 18.2C24.9 17.1 26.2 14.9 23.6 13.3C23.1 13 22.6 12.7 22.1 12.5"
              stroke={`url(#${idPrefix}-msg-ring-grad)`}
              strokeWidth="1.75"
              strokeLinecap="round"
              className="hero-msg-ring"
            />

            {/* Bottom-Right Coral 4-Point Sparkle */}
            <path
              d="M21.4 18.9C21.8 20.6 22.5 21.3 24.2 21.7C22.5 22.1 21.8 22.8 21.4 24.5C21 22.8 20.3 22.1 18.6 21.7C20.3 21.3 21 20.6 21.4 18.9Z"
              fill="#EF4444"
              stroke="#DC2626"
              strokeWidth="0.85"
              strokeLinejoin="round"
              className="hero-msg-sparkle"
            />
          </svg>
        </a>

        {/* Gmail Icon Button */}
        <a
          href="mailto:Mosesobadeyi@gmail.com"
          aria-label="Email Mosesobadeyi@gmail.com"
          data-cursor="link"
          className="group sticker-icon-btn sticker-social-email !w-[32px] !h-[32px] !rounded-[16px] shrink-0"
        >
          <span
            className="social-tooltip pointer-events-none absolute top-full right-0 mt-3 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Mosesobadeyi@gmail.com
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
            <path d="M20 18h-2V9.25L12 13 6 9.25V18H4V6h1.2l6.8 4.25L18.8 6H20v12Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
