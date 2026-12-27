import { useState, useEffect, useRef, useId } from 'react';

// Exact 3-shard Altruiso monogram SVG paths from Altruiso-web-main/src/components/sections/Hero.tsx
const PATH_A =
  'M114.44 34.3202L100.953 4.60528C98.1686 -1.53509 89.448 -1.53509 86.6633 4.60528L35.7779 116.732C34.0507 120.532 35.6087 125.016 39.3098 126.94L172.417 195.986C179.03 199.419 186.256 192.56 183.175 185.778L166.037 148.019C165.311 146.419 164.063 145.108 162.505 144.297L93.8894 108.71C89.2295 106.292 87.2767 100.652 89.448 95.872L114.432 40.813C115.37 38.7545 115.37 36.3858 114.432 34.3272L114.44 34.3202Z';
const PATH_B1 =
  'M153.608 130.62L100.573 103.112C98.2391 101.907 97.2662 99.0795 98.3519 96.6897L118.627 52.0151C120.383 48.1518 125.86 48.1518 127.616 52.0151L160.376 124.191C162.315 128.456 157.768 132.771 153.608 130.613V130.62Z';
const PATH_B2 =
  'M0.465461 192.003L26.303 135.055C27.4732 132.482 30.561 131.41 33.0708 132.714L75.0453 154.491C78.5984 156.331 78.5984 161.414 75.0453 163.254L7.22622 198.425C3.06684 200.583 -1.47323 196.275 0.458411 192.003H0.465461Z';

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpColor(hexA, hexB, t) {
  const pa = parseInt(hexA.slice(1), 16);
  const pb = parseInt(hexB.slice(1), 16);
  const r = Math.round(lerp((pa >> 16) & 255, (pb >> 16) & 255, t));
  const g = Math.round(lerp((pa >> 8) & 255, (pb >> 8) & 255, t));
  const b = Math.round(lerp(pa & 255, pb & 255, t));
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Shared CostGraph-style interactive demo figure wrapper:
 * - Clean frameless stage with 1px inset hairline (no browser chrome or floating badges)
 * - Lazy-triggered entrance via IntersectionObserver
 * - Control bar directly below: Title + 1x / 1/4x speed segmented toggle + Replay button
 * - Hairline left-bordered engineering notes list underneath
 */
function DemoFigure({ title, notes = [], children }) {
  const figureRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = figureRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <figure
      ref={figureRef}
      className="cg-demo-figure w-full lg:w-[min(780px,calc(100vw-320px))] lg:ml-[calc((100%-min(780px,calc(100vw-320px)))/2)] m-0 flex flex-col text-left"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Clean Frameless Stage with 1px inset hairline */}
      <div
        className={`cg-demo-stage relative w-full rounded-[14px] corner-apple overflow-hidden bg-[#05080F] transition-opacity duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {children({ speed: 1, runId: 0, isVisible })}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[14px] corner-apple"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08)' }}
        />
      </div>

      {/* Title Bar Directly Below Stage */}
      <div className="mt-3.5 flex items-center justify-between gap-2">
        <span className="text-[13.5px] font-medium text-black tracking-[-0.01em]">
          {title}
        </span>
      </div>

      {/* Left-Bordered Engineering & UX Notes */}
      {notes.length > 0 && (
        <ul className="mt-3 border-l border-black/12 pl-3.5 flex flex-col gap-1.5 m-0 list-none">
          {notes.map((note, idx) => (
            <li
              key={idx}
              className="text-[13px] sm:text-[13.5px] text-[#6B7280] font-normal leading-[1.55] text-pretty"
            >
              {note}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}

/**
 * 1. Interactive 3-Shard Altruiso Monogram Convergence (Scroll-driven directly by Case Study scroll)
 */
function MonogramStage() {
  const stageRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const scrollContainer = stageEl.closest('.case-study-screen') || window;
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const rect = stageEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Starts converging as the stage enters from the bottom (88% vh) and finishes by ~24% vh
      const startY = vh * 0.88;
      const endY = vh * 0.22;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    scrollContainer.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      scrollContainer.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const inv = 1 - progress;
  const shardAX = lerp(0, -64, inv);
  const shardAY = lerp(0, -26, inv);
  const shardARot = lerp(0, -26, inv);
  const shardAScale = lerp(1, 1.42, inv);

  const shardBX = lerp(0, 68, inv);
  const shardBY = lerp(0, 30, inv);
  const shardBRot = lerp(0, 30, inv);
  const shardBScale = lerp(1, 1.36, inv);

  const colorA = lerpColor('#17406F', '#0276E8', progress);
  const colorB = lerpColor('#1E5568', '#0276E8', progress);

  return (
    <div
      ref={stageRef}
      className="relative w-full h-[260px] sm:h-[310px] px-5 sm:px-7 text-white select-none flex items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 75% 75% at 50% 50%, rgba(2,118,232,0.16) 0%, rgba(5,8,15,0) 70%), #000000',
      }}
    >
      <div className="relative w-[138px] h-[148px] sm:w-[162px] sm:h-[174px]">
        <svg
          viewBox="0 0 185 200"
          className="absolute inset-0 w-full h-full overflow-visible will-change-transform"
          style={{
            transform: `translate3d(${shardAX.toFixed(2)}px, ${shardAY.toFixed(2)}px, 0) rotate(${shardARot.toFixed(2)}deg) scale(${shardAScale.toFixed(3)})`,
          }}
        >
          <path d={PATH_A} fill={colorA} />
        </svg>
        <svg
          viewBox="0 0 185 200"
          className="absolute inset-0 w-full h-full overflow-visible will-change-transform"
          style={{
            transform: `translate3d(${shardBX.toFixed(2)}px, ${shardBY.toFixed(2)}px, 0) rotate(${shardBRot.toFixed(2)}deg) scale(${shardBScale.toFixed(3)})`,
          }}
        >
          <path d={PATH_B1} fill={colorB} />
          <path d={PATH_B2} fill={colorB} />
        </svg>
      </div>
    </div>
  );
}

export function AltruisoMonogramDemo() {
  return (
    <DemoFigure
      title="Hero monogram convergence"
      notes={[
        'Splits the Altruiso monogram into two overlapping SVG layers so scrolling drives translate, rotate, scale, and color convergence from dark slate (#17406F) to brand blue (#0276E8).',
        'Scroll past the frame to watch the three shards lock into the final Altruiso mark in real time.',
      ]}
    >
      {() => <MonogramStage />}
    </DemoFigure>
  );
}

/**
 * 2. Interactive Dual-Platform Cards (Investments vs. Strategies)
 */
const PLATFORMS = [
  {
    id: 'investments',
    name: 'Altruiso Investments',
    tagline: 'Building long-term value through ownership.',
    route: '/investments',
    cta: 'Typeform Pitch Intake',
    steps: [
      { num: '01', label: 'Discover', desc: 'Identify founders & durable businesses.' },
      { num: '02', label: 'Evaluate', desc: 'Audit financials with focus on quality.' },
      { num: '03', label: 'Invest', desc: 'Flexible equity or strategic partnerships.' },
      { num: '04', label: 'Grow', desc: 'Governance support without bureaucracy.' },
    ],
  },
  {
    id: 'strategies',
    name: 'Altruiso Strategies',
    tagline: 'Helping organizations solve meaningful challenges.',
    route: '/strategies',
    cta: 'Calendly 30-Min Consultation',
    steps: [
      { num: '01', label: 'Strategic Planning', desc: 'Government & economic roadmaps.' },
      { num: '02', label: 'Organizational Growth', desc: 'Leadership & change transformation.' },
      { num: '03', label: 'Learning & Capability', desc: 'Financial wellness & workshops.' },
      { num: '04', label: 'Community & Advisory', desc: 'Stakeholder facilitation & partnerships.' },
    ],
  },
];

function EcosystemStage({ speed, runId, isVisible }) {
  const [selectedId, setSelectedId] = useState('investments');
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    setSelectedId('investments');
    setEntered(false);
    const t = setTimeout(() => setEntered(true), 80);
    return () => clearTimeout(t);
  }, [runId, isVisible]);

  const active = PLATFORMS.find((p) => p.id === selectedId) || PLATFORMS[0];
  const durMs = Math.round(360 / speed);

  return (
    <div className="w-full bg-[#0A0A0A] text-white p-5 sm:p-7 select-none">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {PLATFORMS.map((p, idx) => {
          const isSelected = p.id === selectedId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              data-cursor="link"
              className="group relative text-left rounded-[12px] p-4 sm:p-5 cursor-pointer"
              style={{
                background: isSelected
                  ? 'radial-gradient(ellipse 100% 90% at 50% 0%, rgba(2,118,232,0.18) 0%, transparent 65%), #101215'
                  : '#101215',
                border: isSelected
                  ? '1px solid rgba(2,118,232,0.55)'
                  : '1px solid rgba(255,255,255,0.08)',
                boxShadow: isSelected
                  ? '0 0 32px rgba(2,118,232,0.18), inset 0 0 24px rgba(2,118,232,0.07)'
                  : 'none',
                opacity: entered ? 1 : 0,
                transform: entered ? 'translateY(0)' : 'translateY(14px)',
                transition: `all ${durMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.round((idx * 80) / speed)}ms`,
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[15px] font-medium text-white">{p.name}</span>
                <span className="text-[11px] font-mono text-[#0276E8]">{p.route}</span>
              </div>
              <p className="text-[13px] text-white/55 leading-[1.5] m-0">{p.tagline}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[12px] font-medium text-white/80">
            {active.id === 'investments' ? 'Investment Process' : 'Core Focus Disciplines'}
          </span>
          <span className="text-[11.5px] text-[#0276E8] font-medium">{active.cta} →</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {active.steps.map((st, idx) => (
            <div
              key={`${active.id}-${st.num}`}
              className="rounded-[10px] bg-[#121418] border border-white/[0.07] p-3 flex flex-col gap-1"
              style={{
                opacity: entered ? 1 : 0,
                transform: entered ? 'translateY(0)' : 'translateY(10px)',
                transition: `all ${durMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.round((idx * 65) / speed)}ms`,
              }}
            >
              <span className="text-[10.5px] font-mono text-white/35">{st.num}</span>
              <span className="text-[12.5px] font-medium text-white leading-[1.3]">{st.label}</span>
              <span className="text-[11.5px] text-white/50 leading-[1.4]">{st.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AltruisoEcosystemDemo() {
  return (
    <DemoFigure
      title="Dual-platform switcher & edge lighting"
      notes={[
        'Replicates the blue edge-lit hover glow and radial top-illumination from OurEcosystem.tsx while letting visitors switch live between /investments and /strategies.',
        'Separates founder capital intake (Typeform) from public-sector and institutional advisory (Calendly) without burying either path.',
      ]}
    >
      {(props) => <EcosystemStage {...props} />}
    </DemoFigure>
  );
}

/**
 * 3. Interactive 7-Sector Portfolio Allocation DonutChart (exact data & math from DonutChart.tsx)
 */
const PORTFOLIO_SECTORS = [
  { label: 'Technology', value: 25, color: '#0276E8' },
  { label: 'Real estate', value: 25, color: '#8B5CF6' },
  { label: 'Energy', value: 10, color: '#059669' },
  { label: 'Education', value: 10, color: '#0891B2' },
  { label: 'Food', value: 10, color: '#EA580C' },
  { label: 'Travel & Hospitality', value: 10, color: '#EC4899' },
  { label: 'Health Care', value: 10, color: '#EAB308' },
];

function PortfolioStage({ speed, runId, isVisible }) {
  const uid = useId();
  const [active, setActive] = useState(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    setActive(null);
    setArmed(false);
    const t = setTimeout(() => setArmed(true), 80);
    return () => clearTimeout(t);
  }, [runId, isVisible]);

  const size = 210;
  const thickness = 25;
  const total = PORTFOLIO_SECTORS.reduce((sum, d) => sum + d.value, 0);
  const radius = (size - thickness) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  const gap = 2;

  const fractions = PORTFOLIO_SECTORS.map((d) => (total > 0 ? d.value / total : 0));
  const segments = PORTFOLIO_SECTORS.map((d, i) => {
    const startFraction = fractions.slice(0, i).reduce((a, b) => a + b, 0);
    const length = Math.max(fractions[i] * circumference - gap, 0);
    return {
      ...d,
      i,
      dashArray: armed ? `${length} ${circumference - length}` : `0 ${circumference}`,
      dashOffset: -(startFraction * circumference),
      pct: Math.round(fractions[i] * 100),
    };
  });

  const centered = active != null ? segments[active] : null;
  const durMs = Math.round(250 / speed);
  const drawMs = Math.round(620 / speed);

  return (
    <div className="w-full bg-[#000000] text-white p-6 sm:p-8 select-none">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-10">
        {/* Donut SVG */}
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label="Altruiso portfolio allocation by sector"
          >
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth={thickness}
            />
            <g transform={`rotate(-90 ${cx} ${cy})`}>
              {segments.map((s) => (
                <circle
                  key={s.label}
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={active === s.i ? thickness + 3 : thickness}
                  strokeLinecap="butt"
                  strokeDasharray={s.dashArray}
                  strokeDashoffset={s.dashOffset}
                  onMouseEnter={() => setActive(s.i)}
                  onMouseLeave={() => setActive(null)}
                  onClick={() => setActive((prev) => (prev === s.i ? null : s.i))}
                  style={{
                    cursor: 'pointer',
                    opacity: active == null || active === s.i ? 1 : 0.3,
                    transition: `stroke-dasharray ${drawMs}ms cubic-bezier(0.22, 1, 0.36, 1) ${Math.round((s.i * 55) / speed)}ms, opacity ${durMs}ms ease, stroke-width ${durMs}ms ease`,
                  }}
                />
              ))}
            </g>
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
            <span className="text-[34px] font-medium text-white leading-none tabular-nums tracking-[-0.03em]">
              {centered ? `${centered.pct}%` : PORTFOLIO_SECTORS.length}
            </span>
            <span className="text-[12px] text-white/50 mt-1.5 leading-[1.2] max-w-[11ch]">
              {centered ? centered.label : 'Sectors'}
            </span>
          </div>
        </div>

        {/* Interactive Legend Table */}
        <ul className="flex flex-col w-full flex-1 m-0 p-0 list-none" id={uid}>
          {segments.map((s) => {
            const isHighlighted = active === s.i;
            return (
              <li
                key={s.label}
                onMouseEnter={() => setActive(s.i)}
                onMouseLeave={() => setActive(null)}
                onClick={() => setActive((prev) => (prev === s.i ? null : s.i))}
                className="flex items-center justify-between gap-3 py-2.5 border-b border-white/[0.08] last:border-b-0 cursor-pointer"
                style={{
                  opacity: active == null || isHighlighted ? 1 : 0.35,
                  transition: `opacity ${durMs}ms ease`,
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[11px] font-mono text-white/35 tabular-nums">
                    0{s.i + 1}
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: s.color }}
                    aria-hidden="true"
                  />
                  <span className="text-[14px] text-white/90 truncate">{s.label}</span>
                </div>
                <span className="text-[14px] font-medium text-white tabular-nums shrink-0">
                  {s.pct}%
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function AltruisoPortfolioDemo() {
  return (
    <DemoFigure
      title="Hover to isolate · 7-sector portfolio"
      notes={[
        'Hovering any donut arc or legend row isolates that sector, dims non-matching segments to 30% opacity, and updates the center readout live.',
        '2px surface gaps between segments and direct tabular labels ensure identity never relies on color alone.',
      ]}
    >
      {(props) => <PortfolioStage {...props} />}
    </DemoFigure>
  );
}

export function renderCaseStudyInteraction(widget) {
  if (widget === 'altruiso-monogram') return <AltruisoMonogramDemo />;
  if (widget === 'altruiso-ecosystem') return <AltruisoEcosystemDemo />;
  if (widget === 'altruiso-portfolio') return <AltruisoPortfolioDemo />;
  return null;
}
