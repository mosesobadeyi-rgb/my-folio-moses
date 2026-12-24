import { useState, useEffect } from 'react';
import { Eye, Heart, Sparkles, Code2, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenPage, className = '' }) {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        });
        setCurrentTime(formatter.format(new Date()));
      } catch {
        const date = new Date();
        setCurrentTime(
          `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
        );
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleBackToTop = () => {
    if (onOpenPage) {
      onOpenPage(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`footer-showcase relative w-full bg-[#F7F7FA] text-[#111114] font-sans flex flex-col justify-between overflow-hidden ${className}`}
      style={{ minHeight: '92dvh' }}
    >
      {/* Subtle diagonal light streaks matching the wordmark angle */}
      <div className="footer-streaks pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-between px-5 sm:px-8 md:px-10 pt-20 sm:pt-28 pb-6 sm:pb-8">
        {/* Centerpiece Glossy Pastel Script Wordmark */}
        <div className="flex-1 flex flex-col items-center justify-center w-full my-auto py-8 sm:py-12">
          <button
            type="button"
            onClick={handleBackToTop}
            title="Back to top"
            aria-label="Moses Obadeyi — back to top"
            className="footer-wordmark-btn group relative flex items-center justify-center w-full max-w-[920px] cursor-pointer select-none border-0 bg-transparent p-0 focus:outline-none"
          >
            <svg
              viewBox="0 0 920 420"
              className="w-[88vw] max-w-[780px] h-auto overflow-visible transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:-rotate-[1deg]"
              role="img"
              aria-label="Moses"
            >
              <defs>
                <linearGradient id="footer-moses-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFE27A" />
                  <stop offset="35%" stopColor="#FF8A65" />
                  <stop offset="68%" stopColor="#FF6BC9" />
                  <stop offset="100%" stopColor="#9B8CFF" />
                </linearGradient>
                <linearGradient id="footer-moses-pink" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6E8BFF" />
                  <stop offset="50%" stopColor="#3358FF" />
                  <stop offset="100%" stopColor="#0012FF" />
                </linearGradient>
                <linearGradient id="footer-moses-blue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="55%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#4338CA" />
                </linearGradient>
                <filter id="footer-moses-glow" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="14" result="blur" />
                </filter>
                <filter id="footer-moses-soft" x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="5" />
                </filter>
                <filter id="footer-moses-inner-soft" x="-10%" y="-10%" width="120%" height="120%">
                  <feGaussianBlur stdDeviation="2.5" />
                </filter>
              </defs>

              <g transform="rotate(-7 460 210)">
                {/* Wide ambient blue aura shadow */}
                <text
                  x="460"
                  y="272"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="none"
                  stroke="#0012FF"
                  strokeWidth="42"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  opacity="0.28"
                  filter="url(#footer-moses-glow)"
                >
                  Moses
                </text>

                {/* Extruded 3D blue depth layer */}
                <text
                  x="466"
                  y="270"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="none"
                  stroke="url(#footer-moses-blue)"
                  strokeWidth="36"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  opacity="0.78"
                  filter="url(#footer-moses-soft)"
                >
                  Moses
                </text>

                {/* Crisp outer sky-blue outline */}
                <text
                  x="460"
                  y="258"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="none"
                  stroke="url(#footer-moses-blue)"
                  strokeWidth="30"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  Moses
                </text>

                {/* Soft glowing pink middle bevel */}
                <text
                  x="460"
                  y="258"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="none"
                  stroke="url(#footer-moses-pink)"
                  strokeWidth="19"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  filter="url(#footer-moses-inner-soft)"
                >
                  Moses
                </text>

                {/* Crisp pastel pink rim */}
                <text
                  x="460"
                  y="258"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="url(#footer-moses-pink)"
                  stroke="url(#footer-moses-pink)"
                  strokeWidth="11"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  Moses
                </text>

                {/* Luminous pastel yellow inner fill */}
                <text
                  x="460"
                  y="258"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="url(#footer-moses-fill)"
                  filter="url(#footer-moses-inner-soft)"
                  opacity="0.96"
                >
                  Moses
                </text>

                {/* Sharp glossy center core */}
                <text
                  x="460"
                  y="256"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Yellowtail', 'Caveat', cursive",
                    fontSize: '250px',
                    letterSpacing: '0.01em',
                  }}
                  fill="url(#footer-moses-fill)"
                >
                  Moses
                </text>
              </g>
            </svg>
          </button>

          {/* Centered Micro-Credit Stack */}
          <div
            className="mt-8 sm:mt-10 flex flex-col items-center text-center gap-0.5 text-[14px] sm:text-[15px] leading-[1.35] font-medium"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <a
              href="mailto:Mosesobadeyi@gmail.com"
              className="m-0 hover:text-[#0012ff] transition-colors cursor-pointer"
              title="Send Email"
            >
              Mosesobadeyi@gmail.com
            </a>
            <p className="m-0 tracking-[0.02em]">100% CARE</p>

            <div className="my-1.5 flex items-center justify-center gap-2" aria-hidden="true">
              <Eye className="w-[14px] h-[14px]" strokeWidth={1.85} />
              <Heart className="w-[13.5px] h-[13.5px]" strokeWidth={1.85} />
              <Sparkles className="w-[14px] h-[14px]" strokeWidth={1.85} />
              <Code2 className="w-[14px] h-[14px]" strokeWidth={1.85} />
            </div>

            <p className="m-0">Designed &amp; built by</p>
            <p className="m-0 tracking-[0.02em]">MOSES OBADEYI</p>
            <p className="m-0">Always exploring.</p>
          </div>
        </div>

        {/* Minimal Edge-to-Edge Bottom Anchor Bar */}
        <div
          className="w-full pt-10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-medium text-[#4B5563]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <span className="footer-meta-text sm:text-left text-center whitespace-nowrap">
            Product &amp; UX Design
          </span>

          <span className="footer-meta-text text-center whitespace-nowrap">
            ©2026 Moses Obadeyi. All rights reserved.
            {currentTime ? ` · Lagos ${currentTime}` : ''}
          </span>

          <button
            type="button"
            onClick={handleBackToTop}
            className="footer-meta-btn inline-flex items-center gap-1.5 text-[#111114] hover:text-[#0012ff] transition-colors cursor-pointer bg-transparent border-0 p-0 whitespace-nowrap"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </footer>
  );
}
