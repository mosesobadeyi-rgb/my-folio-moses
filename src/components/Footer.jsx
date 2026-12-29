import { useState, useEffect, memo } from 'react';
import { openCalcom, CALCOM_URL, CALCOM_LINK } from '../utils/calcom';

const FooterClock = memo(function FooterClock() {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        setCurrentTime(formatter.format(new Date()));
      } catch {
        const date = new Date();
        const hrs = String(date.getHours()).padStart(2, '0');
        const mins = String(date.getMinutes()).padStart(2, '0');
        const secs = String(date.getSeconds()).padStart(2, '0');
        setCurrentTime(`${hrs}:${mins}:${secs}`);
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return <span className="tabular-nums">Lagos (GMT+1) {currentTime || '19:00:00'}</span>;
});

/**
 * Exact 3-row geometric shape-badge quote centerpiece:
 * "Creativity grows out of / 2 things: CURIOSITY / and IMAGINATION ! — BENNY GOODMAN"
 */
function CreativityQuoteGraphic() {
  return (
    <div className="w-full max-w-[540px] mx-auto flex flex-col items-center gap-5 select-none">
      <svg
        viewBox="0 0 540 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible block"
        role="img"
        aria-label="Creativity grows out of 2 things: Curiosity and Imagination! — Benny Goodman"
      >
        {/* ROW 1 */}
        {/* 1. "Creativity" — Cobalt Blue Pill */}
        <g className="config-glyph cursor-default">
          <rect x="8" y="8" width="194" height="68" rx="34" fill="#2B50F6" />
          <text
            x="105"
            y="49"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Inter', sans-serif"
            fontSize="24"
            fontWeight="500"
            letterSpacing="-0.02em"
          >
            Creativity
          </text>
        </g>

        {/* 2. "grows" — White Scalloped Cloud Pill */}
        <g className="config-glyph cursor-default">
          <path
            d="M236 16C236 9.5 242 6 248.5 6C253.5 6 257.5 8.5 260 11.5C262.5 8.5 266.5 6 271.5 6C276.5 6 280.5 8.5 283 11.5C285.5 8.5 289.5 6 294.5 6C299.5 6 303.5 8.5 306 11.5C308.5 8.5 312.5 6 317.5 6C324 6 330 9.5 330 16V68C330 74.5 324 78 317.5 78C312.5 78 308.5 75.5 306 72.5C303.5 75.5 299.5 78 294.5 78C289.5 78 285.5 75.5 283 72.5C280.5 75.5 276.5 78 271.5 78C266.5 78 262.5 75.5 260 72.5C257.5 75.5 253.5 78 248.5 78C242 78 236 74.5 236 68V16Z"
            className="quote-white-badge"
            fill="#FFFFFF"
          />
          <text
            x="283"
            y="49"
            textAnchor="middle"
            fill="#111113"
            fontFamily="'Inter', sans-serif"
            fontSize="24"
            fontWeight="500"
            letterSpacing="-0.02em"
          >
            grows
          </text>
        </g>

        {/* 3. "out of" — Orchid Magenta Rectangle */}
        <g className="config-glyph cursor-default">
          <rect x="356" y="8" width="172" height="68" fill="#DC53F5" />
          <text
            x="442"
            y="49"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Inter', sans-serif"
            fontSize="24"
            fontWeight="500"
            letterSpacing="-0.015em"
          >
            out of
          </text>
        </g>

        {/* ROW 2 */}
        {/* 4. "2" — Acid Lime 8-Spoke Chunky Gear / Asterisk */}
        <g className="config-glyph cursor-default">
          <g transform="translate(52, 127)">
            <rect x="-10" y="-38" width="20" height="76" fill="#D9F95B" />
            <rect x="-10" y="-38" width="20" height="76" fill="#D9F95B" transform="rotate(45)" />
            <rect x="-10" y="-38" width="20" height="76" fill="#D9F95B" transform="rotate(90)" />
            <rect x="-10" y="-38" width="20" height="76" fill="#D9F95B" transform="rotate(135)" />
            <circle cx="0" cy="0" r="24" fill="#D9F95B" />
          </g>
          <text
            x="52"
            y="136"
            textAnchor="middle"
            fill="#111113"
            fontFamily="'Inter', sans-serif"
            fontSize="26"
            fontWeight="600"
          >
            2
          </text>
        </g>

        {/* 5. "things:" — Signal Red Notched Plaque */}
        <g className="config-glyph cursor-default">
          <path
            d="M138 92H254V104C264 104 270 112 270 127C270 142 264 150 254 150V162H138V150C128 150 122 142 122 127C122 112 128 104 138 104V92Z"
            fill="#F32013"
          />
          <text
            x="196"
            y="135"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Inter', sans-serif"
            fontSize="24"
            fontWeight="500"
            letterSpacing="-0.015em"
          >
            things:
          </text>
        </g>

        {/* 6. "CURIOSITY" — Cobalt Blue Wide Rectangle */}
        <g className="config-glyph cursor-default">
          <rect x="296" y="92" width="232" height="70" fill="#2B50F6" />
          <text
            x="412"
            y="135"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Inter', sans-serif"
            fontSize="20"
            fontWeight="500"
            letterSpacing="0.16em"
          >
            CURIOSITY
          </text>
        </g>

        {/* ROW 3 */}
        {/* 7. "and" — Orchid Magenta Bowtie / Hourglass Cutout */}
        <g className="config-glyph cursor-default">
          <path
            d="M12 178H34C40 191 52 197 62 197C72 197 84 191 90 178H112V242H90C84 229 72 223 62 223C52 223 40 229 34 242H12V178Z"
            fill="#DC53F5"
          />
          <text
            x="62"
            y="218"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Inter', sans-serif"
            fontSize="22"
            fontWeight="500"
            letterSpacing="-0.015em"
          >
            and
          </text>
        </g>

        {/* 8. "IMAGINATION" — Acid Lime Double-Notched Ribbon Banner */}
        <g className="config-glyph cursor-default">
          <polygon
            points="136,178 430,178 408,210 430,242 136,242 158,210"
            fill="#D9F95B"
          />
          <text
            x="283"
            y="218"
            textAnchor="middle"
            fill="#111113"
            fontFamily="'Inter', sans-serif"
            fontSize="20"
            fontWeight="500"
            letterSpacing="0.15em"
          >
            IMAGINATION
          </text>
        </g>

        {/* 9. "!" — White 8-Petal Daisy Burst */}
        <g className="config-glyph cursor-default">
          <g transform="translate(486, 210)" className="quote-white-badge">
            <rect x="-9" y="-38" width="18" height="76" rx="9" fill="#FFFFFF" />
            <rect x="-9" y="-38" width="18" height="76" rx="9" fill="#FFFFFF" transform="rotate(45)" />
            <rect x="-9" y="-38" width="18" height="76" rx="9" fill="#FFFFFF" transform="rotate(90)" />
            <rect x="-9" y="-38" width="18" height="76" rx="9" fill="#FFFFFF" transform="rotate(135)" />
            <circle cx="0" cy="0" r="20" fill="#FFFFFF" />
          </g>
          <text
            x="486"
            y="221"
            textAnchor="middle"
            fill="#111113"
            fontFamily="'Inter', sans-serif"
            fontSize="32"
            fontWeight="700"
          >
            !
          </text>
        </g>
      </svg>

      <span className="text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.22em] text-[#8E8E93]">
        BENNY GOODMAN
      </span>
    </div>
  );
}

export default function Footer({ onOpenPage, className = '' }) {
  const handleLinkClick = (href, pageName) => {
    if (pageName && onOpenPage) {
      onOpenPage(pageName);
      return;
    }
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="footer"
      className={`config-footer relative w-full text-charcoal pt-8 sm:pt-12 pb-6 sm:pb-8 overflow-hidden ${className}`}
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="w-full px-5 sm:px-6 md:px-[30px] flex flex-col justify-between min-h-[540px] sm:min-h-[620px] gap-10 sm:gap-14">

        {/* TOP EDITORIAL HEADER */}
        <div className="flex items-start justify-between gap-4 text-left">
          <div className="flex flex-col leading-[1.45] text-[11.5px] sm:text-[12.5px] text-[#6B7280]">
            <span className="font-medium text-charcoal">Open for select collaborations.</span>
            <span>Product design, design systems &amp; frontend engineering.</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[11.5px] text-[#8E8E93]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
            <span className="text-charcoal font-medium">Available</span>
            <span>·</span>
            <FooterClock />
          </div>
        </div>

        {/* CENTERPIECE: GEOMETRIC SHAPE-BADGE QUOTE */}
        <div className="w-full py-4 sm:py-8 flex items-center justify-center">
          <CreativityQuoteGraphic />
        </div>

        {/* BOTTOM 3-ARTBOARD SPREAD */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7 items-stretch">

          {/* ARTBOARD 1 (LEFT): Direct contact + organic accents + geometric bottom strip */}
          <div className="config-artboard relative overflow-hidden flex flex-col justify-between min-h-[210px] sm:min-h-[224px] text-left">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 w-[34px] h-[96px] bg-[#FFF066] rounded-br-[36px] rounded-tr-[14px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[34px] -right-[14px] w-[44px] h-[112px] bg-[#A3F77B] rounded-l-[40px]"
            />

            <div className="relative z-10 px-10 pt-7 pb-3 flex flex-col items-start justify-center gap-1">
              <span className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.03em] leading-[1.15] text-charcoal">
                Let’s build something lasting.
              </span>
            </div>

            <div className="relative z-10 px-5 pb-3.5 flex flex-col gap-0.5 leading-[1.35]">
              <a
                href="mailto:Mosesobadeyi@gmail.com"
                data-cursor="link"
                className="text-[13.5px] font-medium text-charcoal hover:text-[#0a6cff] transition-colors w-fit"
              >
                Mosesobadeyi@gmail.com
              </a>
              <span className="text-[12px] text-[#6B7280]">
                Direct inquiries &amp; product consulting.
              </span>
            </div>

            <div aria-hidden="true" className="relative z-10 w-full h-[30px] shrink-0 overflow-hidden">
              <svg viewBox="0 0 360 30" preserveAspectRatio="none" className="w-full h-full block">
                <rect x="0" y="0" width="46" height="30" fill="#6B8CFF" />
                <rect x="46" y="0" width="46" height="30" fill="#A3F77B" />
                <rect x="92" y="0" width="44" height="30" fill="#FF6F61" />
                <rect x="136" y="0" width="46" height="30" fill="#F48FE5" />
                <rect x="182" y="0" width="66" height="30" fill="#6B8CFF" />
                <path d="M182 30 A33 26 0 0 1 248 30 Z" fill="#4E73FF" />
                <rect x="248" y="0" width="42" height="30" fill="#F48FE5" />
                <rect x="290" y="0" width="40" height="30" fill="#FF6F61" />
                <rect x="330" y="0" width="30" height="30" fill="#FFF066" />
              </svg>
            </div>
          </div>

          {/* ARTBOARD 2 (MIDDLE): 4-row edge-to-edge color-block navigation & social matrix */}
          <div className="config-artboard overflow-hidden grid grid-rows-4 min-h-[210px] sm:min-h-[224px] select-none">
            {/* Row 1 */}
            <div className="flex w-full h-full">
              <button
                type="button"
                onClick={() => handleLinkClick('#work', 'work')}
                data-cursor="link"
                className="flex-[1.2] bg-[#111113] text-white px-3 flex items-center justify-start text-[16px] sm:text-[18px] font-medium tracking-[-0.025em] border-0 cursor-pointer hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Case Studies
              </button>
              <div className="flex-1 config-wordmark-cell px-2.5 flex items-center justify-center">
                <span className="text-[13px] font-semibold tracking-[-0.02em] text-charcoal">
                  Product UI
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleLinkClick('#about', 'about')}
                data-cursor="link"
                className="flex-[0.65] bg-[#A3F77B] text-[#111113] px-2.5 flex items-center justify-center text-[16px] sm:text-[18px] font-medium tracking-[-0.025em] border-0 cursor-pointer hover:brightness-95 transition-[filter] whitespace-nowrap"
              >
                About
              </button>
            </div>

            {/* Row 2 */}
            <div className="flex w-full h-full">
              <a
                href="https://x.com/Moses_Obadeyi"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="flex-[0.85] bg-[#F48FE5] text-[#111113] px-3 flex items-center justify-start text-[16px] sm:text-[18px] font-medium tracking-[-0.025em] hover:brightness-95 transition-[filter] whitespace-nowrap"
              >
                Twitter / X
              </a>
              <a
                href="https://linkedin.com/in/moses-obadeyi"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="flex-[1.15] bg-[#FF6F61] text-[#111113] px-3 flex items-center justify-start text-[16px] sm:text-[18px] font-medium tracking-[-0.025em] hover:brightness-95 transition-[filter] whitespace-nowrap"
              >
                LinkedIn
              </a>
            </div>

            {/* Row 3 */}
            <div className="flex w-full h-full">
              <div className="flex-[0.65] config-wordmark-cell px-2 flex items-center justify-center">
                <span className="text-[13px] font-semibold tracking-[-0.02em] text-charcoal">
                  Systems
                </span>
              </div>
              <a
                href="https://github.com/Moses-Obadeyi"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="flex-[1.1] bg-[#A3F77B] text-[#111113] px-3 flex items-center justify-start text-[16px] sm:text-[18px] font-medium tracking-[-0.025em] hover:brightness-95 transition-[filter] whitespace-nowrap"
              >
                GitHub
              </a>
              <a
                href="https://dribbble.com/mosesobadeyi"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="flex-[0.75] bg-[#FFF066] text-[#111113] px-2.5 flex items-center justify-start text-[16px] sm:text-[18px] font-medium tracking-[-0.025em] hover:brightness-95 transition-[filter] whitespace-nowrap"
              >
                Dribbble
              </a>
            </div>

            {/* Row 4 */}
            <div className="flex w-full h-full">
              <a
                href="https://instagram.com/mosesobadeyi"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="flex-[0.55] bg-[#6B8CFF] text-[#111113] px-2.5 flex items-center justify-center text-[15px] sm:text-[17px] font-medium tracking-[-0.025em] hover:brightness-95 transition-[filter] whitespace-nowrap"
              >
                IG
              </a>
              <div className="flex-[0.8] config-wordmark-cell px-2 flex items-center justify-center">
                <span className="text-[13px] font-semibold tracking-[-0.02em] text-charcoal">
                  Frontend
                </span>
              </div>
              <a
                href={CALCOM_URL}
                onClick={openCalcom}
                data-cal-link={CALCOM_LINK}
                data-cal-config='{"layout":"month_view","theme":"dark"}'
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="flex-[1.2] bg-[#111113] text-white px-3 flex items-center justify-start text-[16px] sm:text-[18px] font-medium tracking-[-0.025em] hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* ARTBOARD 3 (RIGHT): L-shaped pixel-arch mosaic wrapping action cutout */}
          <div className="config-artboard relative overflow-hidden min-h-[210px] sm:min-h-[224px] flex flex-col justify-between">
            <svg
              viewBox="0 0 360 224"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <rect x="0" y="0" width="90" height="24" fill="#6B8CFF" />
              <rect x="90" y="0" width="84" height="24" fill="#A3F77B" />
              <rect x="174" y="0" width="94" height="24" fill="#F48FE5" />
              <rect x="268" y="0" width="92" height="24" fill="#FFF066" />

              <rect x="0" y="24" width="214" height="86" fill="#FF6F61" />
              <path
                d="M18 110V54H38V38H64V28H150V38H176V54H196V110H168V70H150V56H64V70H46V110H18Z"
                fill="#F48FE5"
              />
              <rect x="214" y="24" width="88" height="86" fill="#FFF066" />
              <path
                d="M360 24H302V110H292C276 110 272 132 284 146C272 162 276 190 296 198V224H360V24Z"
                fill="#A3F77B"
              />
            </svg>

            <div className="relative z-10 mt-[110px] mr-[72px] flex-1 config-artboard-cutout px-5 py-4 flex flex-col items-start justify-center gap-2 text-left">
              <a
                href={CALCOM_URL}
                onClick={openCalcom}
                data-cal-link={CALCOM_LINK}
                data-cal-config='{"layout":"month_view","theme":"dark"}'
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.03em] leading-[1.15] text-charcoal hover:text-[#0a6cff] transition-colors"
              >
                Book a call ↗
              </a>
              <button
                type="button"
                onClick={() => handleLinkClick('#home', null)}
                data-cursor="link"
                className="text-[12px] font-medium text-[#8E8E93] hover:text-charcoal transition-colors bg-transparent border-0 p-0 cursor-pointer"
              >
                Back to top ↑
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM EDITORIAL BASELINE */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] sm:text-[12px] text-[#6B7280]">
          <span className="font-semibold text-charcoal tracking-[-0.015em] text-[13px]">Moses Obadeyi</span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>© 2026. Made with love and purpose.</span>
            <span aria-hidden="true">·</span>
            <FooterClock />
          </div>
        </div>

      </div>
    </footer>
  );
}
