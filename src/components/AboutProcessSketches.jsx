import React, { useEffect, useRef, useState } from 'react';

/**
 * Expressive hand-drawn animated sketches for the 4 Design Process cards on AboutPage:
 * 01 Discovery & Research   — Curious magnifying glass scanning reactive notes, bouncing bars & insight burst
 * 02 Strategy & Wireframing — Wireframe hand-off, spinning decision diamond & spring-snapping grid blocks
 * 03 UI/UX & Prototyping    — Arcing cursor with anticipation press, elastic toggle, token wave & button sparkle
 * 04 Ship                   — Compiling </> recoil, banking paper plane swoop & starburst checkmark pop
 */
export default function AboutProcessSketch({ step }) {
  const frameRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '40px 0px', threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      data-inview={inView ? 'true' : 'false'}
      className="process-sketch-frame relative w-full h-[98px] rounded-[11px] overflow-hidden flex items-center justify-center mb-3.5"
      aria-hidden="true"
    >
      {step === '01' && <DiscoverySketch />}
      {step === '02' && <WireframeSketch />}
      {step === '03' && <PrototypeSketch />}
      {step === '04' && <ShipSketch />}
    </div>
  );
}

function DiscoverySketch() {
  return (
    <svg
      viewBox="0 0 220 98"
      fill="none"
      className="w-full h-full max-w-[230px]"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Subtle hand-drawn connection dashes between research artifacts */}
      <path
        d="M66 36 C82 32, 92 40, 104 42"
        className="ps-ink-faint"
        strokeWidth="1.25"
        strokeDasharray="3 4"
      />
      <path
        d="M126 52 C140 56, 150 48, 160 44"
        className="ps-ink-faint"
        strokeWidth="1.25"
        strokeDasharray="3 4"
      />

      {/* Left sticky note: User interview card (wiggles when inspected) */}
      <g className="ps-note-left">
        <path
          d="M22 25 C34 24, 52 24.5, 62 25.5 C63 39, 62.5 55, 61.5 67 C48 68, 33 67.5, 22.5 66.5 C21.5 53, 22 37, 22 25 Z"
          className="ps-fill-paper ps-ink"
          strokeWidth="1.45"
        />
        <circle cx="34" cy="39" r="4.2" className="ps-ink-muted" strokeWidth="1.3" />
        <path d="M27.5 50 C29 45.8, 39 45.8, 40.5 50" className="ps-ink-muted" strokeWidth="1.3" />
        <path d="M44 37 L56 36.5" className="ps-ink-muted" strokeWidth="1.3" />
        <path d="M44 42.5 L55 42.5" className="ps-ink-faint" strokeWidth="1.3" />
        <path d="M28 57.5 L54 57" className="ps-ink-faint" strokeWidth="1.3" />
        <path d="M28 62 L46 62" className="ps-ink-faint" strokeWidth="1.3" />
      </g>

      {/* Center research insight node (blooms + sparkles when loupe zooms in) */}
      <g>
        <circle
          cx="114"
          cy="47"
          r="15"
          className="ps-insight-ring ps-accent"
          strokeWidth="1.5"
          strokeDasharray="3.5 3"
        />
        <circle
          cx="114"
          cy="47"
          r="10"
          className="ps-insight-halo ps-accent"
          strokeWidth="1.2"
        />
        <circle cx="114" cy="47" r="4.5" className="ps-insight-dot ps-accent-fill" />
        {/* Expressive hand-drawn sparkles around insight */}
        <g className="ps-insight-spark ps-accent">
          <path d="M114 21 L114 26 M111.5 23.5 L116.5 23.5" strokeWidth="1.5" />
          <path d="M135 33 L139 30" strokeWidth="1.5" />
          <path d="M93 33 L89 30" strokeWidth="1.5" />
          <path d="M134 62 L138 65" strokeWidth="1.4" />
        </g>
      </g>

      {/* Right mini chart card: Market signals (bars bounce up when scanned) */}
      <g className="ps-note-right">
        <path
          d="M158 28 C170 27.5, 186 28, 198 28.5 C198.5 41, 198 56, 197.5 67 C185 67.5, 170 67.5, 158.5 66.5 C157.8 54, 158 40, 158 28 Z"
          className="ps-fill-paper ps-ink"
          strokeWidth="1.45"
        />
        <path d="M166 59 L166 50" className="ps-bar ps-bar-1 ps-ink-muted" strokeWidth="2.4" />
        <path d="M174 59 L174 44" className="ps-bar ps-bar-2 ps-ink-muted" strokeWidth="2.4" />
        <path d="M182 59 L182 47" className="ps-bar ps-bar-3 ps-ink-muted" strokeWidth="2.4" />
        <path d="M190 59 L190 36" className="ps-bar ps-bar-4 ps-accent" strokeWidth="2.5" />
        <path d="M163 62 L193 62" className="ps-ink-faint" strokeWidth="1.2" />
      </g>

      {/* Animated curious magnifying glass with lean, zoom & overshoot */}
      <g className="ps-loupe">
        <circle
          cx="114"
          cy="47"
          r="13.5"
          className="ps-loupe-lens ps-ink"
          strokeWidth="1.9"
        />
        <path d="M107 41.5 C109 39, 112 38, 115 38.2" className="ps-accent" strokeWidth="1.5" />
        <path d="M124 57 L135 68.5" className="ps-ink" strokeWidth="2.6" />
      </g>
    </svg>
  );
}

function WireframeSketch() {
  return (
    <svg
      viewBox="0 0 220 98"
      fill="none"
      className="w-full h-full max-w-[230px]"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Step 1: Sketched wireframe screen (fires off journey with micro-recoil) */}
      <g className="ps-wf-box-1">
        <path
          d="M18 22 C33 21.5, 53 22, 68 22.5 C68.8 39, 68.5 58, 67.8 74 C52 74.8, 33 74.5, 18.5 73.8 C17.8 57, 18 39, 18 22 Z"
          className="ps-fill-paper ps-ink"
          strokeWidth="1.5"
        />
        <path d="M18.5 31 L68 31.2" className="ps-ink-faint" strokeWidth="1.25" />
        <circle cx="24" cy="26.5" r="1.3" className="ps-ink-muted-fill" />
        <circle cx="29" cy="26.5" r="1.3" className="ps-ink-muted-fill" />
        <rect x="24" y="37" width="38" height="17" rx="2" className="ps-ink-faint" strokeWidth="1.2" />
        <path d="M24.5 37.5 L61.5 53.5 M61.5 37.5 L24.5 53.5" className="ps-ink-faint" strokeWidth="1" />
        <path d="M25 60.5 L57 60.2" className="ps-ink-muted" strokeWidth="1.4" />
        <path d="M25 66.5 L45 66.8" className="ps-ink-faint" strokeWidth="1.4" />
      </g>

      {/* Connector 1 -> 2 */}
      <path
        d="M72 48 C81 47.5, 86 48.2, 95 48"
        className="ps-flow-line ps-accent"
        strokeWidth="1.6"
        strokeDasharray="4 3"
      />
      <path d="M91.5 44.5 L96 48 L91.5 51.5" className="ps-accent" strokeWidth="1.5" />

      {/* Step 2: Decision / IA diamond (spins 90° with spring bounce when bead arrives) */}
      <g className="ps-wf-diamond">
        <path
          d="M113 33 L128 48 L113 63 L98 48 Z"
          className="ps-fill-paper ps-ink"
          strokeWidth="1.5"
        />
        <path d="M108 48 L118 48 M113 43 L113 53" className="ps-accent" strokeWidth="1.45" />
      </g>

      {/* Connector 2 -> 3 */}
      <path
        d="M131 48 C140 47.8, 146 48.3, 155 48"
        className="ps-flow-line ps-accent"
        strokeWidth="1.6"
        strokeDasharray="4 3"
      />
      <path d="M151.5 44.5 L156 48 L151.5 51.5" className="ps-accent" strokeWidth="1.5" />

      {/* Step 3: Validated layout wireframe (receives flow with bouncy layout snap) */}
      <g className="ps-wf-box-2">
        <path
          d="M159 24 C172 23.5, 188 24, 202 24.5 C202.5 40, 202.2 57, 201.5 72 C188 72.5, 172 72.4, 159.5 71.8 C158.8 56, 159 39, 159 24 Z"
          className="ps-fill-paper ps-ink"
          strokeWidth="1.5"
        />
        <rect x="165" y="31" width="31" height="10" rx="2.5" className="ps-wf-highlight" strokeWidth="1.35" />
        <rect x="165" y="46" width="14" height="19" rx="2.5" className="ps-wf-col-1 ps-ink-muted" strokeWidth="1.25" />
        <rect x="182" y="46" width="14" height="19" rx="2.5" className="ps-wf-col-2 ps-ink-muted" strokeWidth="1.25" />
      </g>

      {/* Animated journey bead with stretch-on-motion */}
      <circle cx="0" cy="0" r="3.6" className="ps-flow-bead ps-accent-fill" />
    </svg>
  );
}

function PrototypeSketch() {
  return (
    <svg
      viewBox="0 0 220 98"
      fill="none"
      className="w-full h-full max-w-[230px]"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Left design-token swatches (bounce in a playful wave) */}
      <g>
        <circle cx="32" cy="34" r="6" className="ps-token ps-token-1 ps-accent-fill" opacity="0.95" />
        <circle cx="32" cy="50" r="5.5" className="ps-token ps-token-2 ps-fill-paper ps-ink" strokeWidth="1.45" />
        <circle cx="32" cy="65" r="5" className="ps-token ps-token-3 ps-ink-faint" strokeWidth="1.4" strokeDasharray="2.5 2.5" />
        <path d="M43 34 L54 34 M43 50 L54 50" className="ps-ink-faint" strokeWidth="1.2" strokeDasharray="2 3" />
      </g>

      {/* Main sketched UI component card (subtle reactive tilt on interaction) */}
      <g className="ps-proto-card">
        <path
          d="M58 18 C96 17.4, 148 17.8, 186 18.6 C187 39, 186.5 60, 185.8 80 C148 80.8, 96 80.4, 58.6 79.8 C57.8 59, 58 38, 58 18 Z"
          className="ps-fill-paper ps-ink"
          strokeWidth="1.5"
        />

        {/* Header row + interactive toggle */}
        <path d="M70 33 L114 32.8" className="ps-ink" strokeWidth="2.1" />
        <path d="M70 41 L98 41" className="ps-ink-faint" strokeWidth="1.5" />

        {/* Interactive toggle switch */}
        <rect
          x="142"
          y="27"
          width="30"
          height="16"
          rx="8"
          className="ps-proto-track"
          strokeWidth="1.45"
        />
        <circle cx="150" cy="35" r="5.2" className="ps-proto-thumb" />

        {/* Interactive pill CTA button */}
        <g className="ps-proto-btn">
          <rect
            x="70"
            y="54"
            width="62"
            height="17"
            rx="8.5"
            className="ps-proto-btn-bg"
            strokeWidth="1.45"
          />
          <path d="M84 62.5 L118 62.5" className="ps-proto-btn-label" strokeWidth="1.9" />
        </g>

        {/* Dual click ripple + celebratory spark ticks */}
        <circle cx="101" cy="62.5" r="9" className="ps-proto-ripple ps-accent" strokeWidth="1.5" />
        <g className="ps-proto-spark ps-accent">
          <path d="M64 51 L60 48" strokeWidth="1.4" />
          <path d="M134 50 L138 47" strokeWidth="1.4" />
          <path d="M101 46 L101 42" strokeWidth="1.4" />
        </g>

        {/* Mini secondary pill */}
        <rect x="139" y="54" width="33" height="17" rx="8.5" className="ps-ink-faint" strokeWidth="1.3" />
      </g>

      {/* Expressive hand-drawn cursor with travel tilt & tactile press */}
      <g className="ps-proto-cursor">
        <path
          d="M0 0 L0 15.5 L4.2 12.2 L7.2 18 L9.6 16.8 L6.6 11 L11.8 10.8 Z"
          className="ps-cursor-fill ps-ink"
          strokeWidth="1.45"
        />
      </g>
    </svg>
  );
}

function ShipSketch() {
  return (
    <svg
      viewBox="0 0 220 98"
      fill="none"
      className="w-full h-full max-w-[230px]"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Left sketched browser/deploy window (anticipation recoil on launch) */}
      <g className="ps-ship-window">
        <path
          d="M22 26 C44 25.4, 74 25.8, 98 26.4 C98.6 42, 98.4 61, 97.6 76 C74 76.6, 44 76.4, 22.5 75.8 C21.8 60, 22 42, 22 26 Z"
          className="ps-fill-paper ps-ink"
          strokeWidth="1.5"
        />
        <path d="M22.5 36 L98 36.2" className="ps-ink-faint" strokeWidth="1.25" />
        <circle cx="29" cy="31" r="1.5" className="ps-ink-muted-fill" />
        <circle cx="35" cy="31" r="1.5" className="ps-ink-muted-fill" />
        <circle cx="41" cy="31" r="1.5" className="ps-ink-muted-fill" />

        {/* Compiling code brackets </> with rhythmic pulse */}
        <path d="M46 47 L40 52.5 L46 58" className="ps-code-left ps-ink" strokeWidth="1.7" />
        <path d="M62 45.5 L56 59.5" className="ps-code-slash ps-accent" strokeWidth="1.65" />
        <path d="M72 47 L78 52.5 L72 58" className="ps-code-right ps-ink" strokeWidth="1.7" />

        {/* Deploy progress track + animated fill */}
        <path d="M33 67 L87 67" className="ps-ink-faint" strokeWidth="3.2" />
        <path
          d="M33 67 L87 67"
          className="ps-ship-progress ps-accent"
          strokeWidth="3.2"
          strokeDasharray="54"
        />
      </g>

      {/* Dashed hand-drawn launch flight arc */}
      <path
        d="M104 62 C124 60, 140 48, 168 28"
        className="ps-ship-trail ps-accent"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Expressive banking paper plane swooping along the arc */}
      <g className="ps-ship-plane">
        <path
          d="M-12 2 L12 -7 L2 10 L-2 3 Z"
          className="ps-cursor-fill ps-ink"
          strokeWidth="1.55"
        />
        <path d="M12 -7 L-2 3 L-1 9" className="ps-accent" strokeWidth="1.35" />
      </g>

      {/* Live / Shipped badge with self-drawing checkmark & starburst rays */}
      <g className="ps-ship-spark">
        <circle cx="188" cy="24" r="9.5" className="ps-accent-soft-fill ps-accent" strokeWidth="1.4" />
        <path
          d="M184 24.3 L187 27.3 L192.8 21"
          className="ps-ship-check ps-accent"
          strokeWidth="1.9"
          strokeDasharray="16"
        />
      </g>
      <g className="ps-ship-burst ps-accent">
        <path d="M188 8 L188 11.5" strokeWidth="1.5" />
        <path d="M201 14 L204 11.5" strokeWidth="1.5" />
        <path d="M202 28 L206 29.5" strokeWidth="1.5" />
        <path d="M175 13 L172 10.5" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
