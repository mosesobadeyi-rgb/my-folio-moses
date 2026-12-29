import { useEffect, useId, useRef, useState } from 'react';
import { getTheme, toggleTheme } from '../utils/theme';
import { playLampThemeSwitch } from '../utils/sound';

const NODE_COUNT = 8;
const ANCHOR_X = 61;
const ANCHOR_Y = 38;
const SEG_LEN = 6;
const REST_END_Y = ANCHOR_Y + SEG_LEN * (NODE_COUNT - 1); // 80
const REST_LEN = REST_END_Y - ANCHOR_Y; // 42
const GRAVITY = 1800; // SVG units/s^2
const AIR_DRAG = 1.22; // Balanced damping for fluid pendulum swing
const CORD_SMOOTH = 0.08;
const SUBSTEPS = 16;
const CONSTRAINT_ITERS = 8;
const SPOOL_MAX = 70.4;
const SHADE_BOTTOM_Y = 53;
const PULL_THRESHOLD = 22;
const RELEASE_MAX_SPEED = 855;

// Inverse masses: node 0 fixed (0), cord nodes 1..6 light (2), knob node 7 heavy (0.25)
const INV_MASS = [0, 2, 2, 2, 2, 2, 2, 0.25];

function createInitialNodes() {
  return Array.from({ length: NODE_COUNT }, (_, i) => ({
    x: ANCHOR_X,
    y: ANCHOR_Y + i * SEG_LEN,
    vx: 0,
    vy: 0,
  }));
}

function buildCordPath(nodes) {
  let d = `M ${nodes[0].x.toFixed(2)} ${nodes[0].y.toFixed(2)}`;
  for (let i = 1; i < nodes.length - 1; i++) {
    const mx = ((nodes[i].x + nodes[i + 1].x) * 0.5).toFixed(2);
    const my = ((nodes[i].y + nodes[i + 1].y) * 0.5).toFixed(2);
    d += ` Q ${nodes[i].x.toFixed(2)} ${nodes[i].y.toFixed(2)} ${mx} ${my}`;
  }
  const last = nodes[nodes.length - 1];
  d += ` L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`;
  return d;
}

export default function ProfileLampSwitch() {
  const uid = useId().replace(/:/g, '');
  const [theme, setTheme] = useState(getTheme);

  const svgRef = useRef(null);
  const cordRef = useRef(null);
  const knobRef = useRef(null);

  const simRef = useRef({
    nodes: createInitialNodes(),
    spoolExt: 0,
    spoolVel: 0,
    dragging: false,
    wasHeld: false,
    dragStartX: 0,
    dragStartY: 0,
    dragMoved: false,
    dragTargetX: ANCHOR_X,
    dragTargetY: REST_END_Y,
    prevTargetX: ANCHOR_X,
    prevTargetY: REST_END_Y,
    impulseStart: 0,
    settleFrames: 0,
    lastTime: 0,
    rafId: 0,
    running: false,
  });

  useEffect(() => {
    const handleThemeChange = (e) => {
      setTheme(e.detail || getTheme());
    };
    window.addEventListener('themechange', handleThemeChange);
    return () => window.removeEventListener('themechange', handleThemeChange);
  }, []);

  useEffect(() => {
    const sim = simRef.current;

    const renderCord = () => {
      if (cordRef.current) {
        cordRef.current.setAttribute('d', buildCordPath(sim.nodes));
      }
      if (knobRef.current) {
        const tip = sim.nodes[NODE_COUNT - 1];
        const refNode = sim.nodes[NODE_COUNT - 3]; // nodes[7] vs nodes[5] for smooth tangent
        const dx = tip.x - refNode.x;
        const dy = tip.y - refNode.y;
        const angle = (-Math.atan2(dx, dy) * 180) / Math.PI;
        knobRef.current.setAttribute(
          'transform',
          `translate(${tip.x.toFixed(2)}, ${tip.y.toFixed(2)}) rotate(${angle.toFixed(2)})`
        );
      }
    };

    const step = (now) => {
      const dt = sim.lastTime ? Math.min(1 / 30, Math.max(0.001, (now - sim.lastTime) / 1000)) : 1 / 60;
      sim.lastTime = now;
      const dtSub = dt / SUBSTEPS;
      const damp = Math.exp(-AIR_DRAG * dtSub);
      const nodes = sim.nodes;

      // Check click impulse (120ms sine-eased pull to +26 SVG units)
      let activeImpulse = false;
      let targetX = sim.dragTargetX;
      let targetY = sim.dragTargetY;

      if (sim.impulseStart > 0) {
        const elapsed = now - sim.impulseStart;
        if (elapsed < 120) {
          activeImpulse = true;
          const t = elapsed / 120;
          targetX = ANCHOR_X;
          targetY = REST_END_Y + 26 * Math.sin((Math.PI / 2) * t);
        } else {
          sim.impulseStart = 0;
        }
      }

      const isHeld = sim.dragging || activeImpulse;

      // Cap release velocity on first frame after pointer/impulse release
      if (!isHeld && sim.wasHeld) {
        const tip = nodes[NODE_COUNT - 1];
        const speed = Math.hypot(tip.vx, tip.vy);
        if (speed > RELEASE_MAX_SPEED) {
          const scale = RELEASE_MAX_SPEED / speed;
          tip.vx *= scale;
          tip.vy *= scale;
        }
      }
      sim.wasHeld = isHeld;

      const startX = sim.prevTargetX;
      const startY = sim.prevTargetY;
      sim.prevTargetX = isHeld ? targetX : nodes[NODE_COUNT - 1].x;
      sim.prevTargetY = isHeld ? targetY : nodes[NODE_COUNT - 1].y;

      for (let sub = 0; sub < SUBSTEPS; sub++) {
        const alpha = (sub + 1) / SUBSTEPS;

        // Underdamped retractable spool spring on segment 0 for bouncy vertical rebound
        sim.spoolVel += ((-1400 * sim.spoolExt - 22 * sim.spoolVel - 3600) / 2) * dtSub;
        sim.spoolExt += sim.spoolVel * dtSub;
        if (sim.spoolExt <= 0) {
          sim.spoolExt = 0;
          if (sim.spoolVel < 0) sim.spoolVel = -sim.spoolVel * 0.45; // Soft elastic bounce at top stop
        } else if (sim.spoolExt > SPOOL_MAX) {
          sim.spoolExt = SPOOL_MAX;
          if (sim.spoolVel > 0) sim.spoolVel = 0;
        }

        // Integrate velocities & positions
        const prevPos = nodes.map((n) => ({ x: n.x, y: n.y }));

        for (let i = 1; i < NODE_COUNT; i++) {
          const n = nodes[i];
          if (isHeld && i === NODE_COUNT - 1) {
            const nx = startX + (targetX - startX) * alpha;
            const ny = startY + (targetY - startY) * alpha;
            n.vx = (nx - n.x) / dtSub;
            n.vy = (ny - n.y) / dtSub;
            n.x = nx;
            n.y = ny;
          } else {
            n.vy += GRAVITY * dtSub;
            n.vx *= damp;
            n.vy *= damp;
            n.x += n.vx * dtSub;
            n.y += n.vy * dtSub;
          }
        }

        // Internal cord velocity smoothing (0.06 Laplacian blend)
        if (NODE_COUNT > 2) {
          const smoothedVx = nodes.map((n) => n.vx);
          const smoothedVy = nodes.map((n) => n.vy);
          for (let i = 1; i < NODE_COUNT - 1; i++) {
            smoothedVx[i] += ((nodes[i - 1].vx + nodes[i + 1].vx) * 0.5 - nodes[i].vx) * CORD_SMOOTH;
            smoothedVy[i] += ((nodes[i - 1].vy + nodes[i + 1].vy) * 0.5 - nodes[i].vy) * CORD_SMOOTH;
          }
          for (let i = 1; i < NODE_COUNT - 1; i++) {
            nodes[i].vx = smoothedVx[i];
            nodes[i].vy = smoothedVy[i];
          }
        }

        // Inextensible-only XPBD rope constraints (8 passes, segments 6 down to 0)
        for (let iter = 0; iter < CONSTRAINT_ITERS; iter++) {
          nodes[0].x = ANCHOR_X;
          nodes[0].y = ANCHOR_Y;

          for (let i = NODE_COUNT - 2; i >= 0; i--) {
            const a = nodes[i];
            const b = nodes[i + 1];
            const wA = INV_MASS[i];
            const wB = isHeld && i + 1 === NODE_COUNT - 1 ? 0 : INV_MASS[i + 1];
            const wSum = wA + wB;
            if (wSum === 0) continue;

            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.0001;
            const restLen = i === 0 ? SEG_LEN + sim.spoolExt : SEG_LEN;
            const excess = dist - restLen;
            if (excess <= 0) continue; // Tension only, slack on compression

            // Allow spool segment 0 to pay out while held
            if (i === 0 && isHeld && sim.spoolExt < SPOOL_MAX) {
              const take = Math.min(excess, SPOOL_MAX - sim.spoolExt);
              sim.spoolExt += take;
              const rem = excess - take;
              if (rem <= 0) continue;
              const corr = rem / (dist * wSum);
              a.x += dx * corr * wA;
              a.y += dy * corr * wA;
              b.x -= dx * corr * wB;
              b.y -= dy * corr * wB;
            } else {
              const corr = excess / (dist * wSum);
              a.x += dx * corr * wA;
              a.y += dy * corr * wA;
              b.x -= dx * corr * wB;
              b.y -= dy * corr * wB;
            }
          }

          // Shade-bottom collision for nodes 3..7
          for (let i = 3; i < NODE_COUNT; i++) {
            const n = nodes[i];
            if (n.y < SHADE_BOTTOM_Y && n.x > 17 && n.x < 79) {
              n.y = SHADE_BOTTOM_Y;
              if (n.vy < 0) n.vy = 0;
              n.vx *= 0.85;
            }
          }
        }

        // Update velocities from constraint projection
        for (let i = 1; i < NODE_COUNT; i++) {
          if (isHeld && i === NODE_COUNT - 1) continue;
          const n = nodes[i];
          n.vx = (n.x - prevPos[i].x) / dtSub;
          n.vy = (n.y - prevPos[i].y) / dtSub;
        }
      }

      renderCord();

      // Check settle condition: |spoolVel| + sum(|vx| + |vy|) <= 3 for 8 frames
      let totalSpeed = Math.abs(sim.spoolVel);
      for (let i = 1; i < NODE_COUNT; i++) {
        totalSpeed += Math.abs(nodes[i].vx) + Math.abs(nodes[i].vy);
      }

      if (!isHeld && totalSpeed <= 3) {
        sim.settleFrames += 1;
      } else {
        sim.settleFrames = 0;
      }

      if (isHeld || sim.settleFrames < 8) {
        sim.rafId = requestAnimationFrame(step);
      } else {
        sim.nodes = createInitialNodes();
        sim.spoolExt = 0;
        sim.spoolVel = 0;
        sim.running = false;
        sim.rafId = 0;
        sim.lastTime = 0;
        renderCord();
      }
    };

    sim.startLoop = () => {
      if (!sim.running) {
        sim.running = true;
        sim.lastTime = 0;
        sim.settleFrames = 0;
        sim.rafId = requestAnimationFrame(step);
      }
    };

    renderCord();

    return () => {
      if (sim.rafId) cancelAnimationFrame(sim.rafId);
      sim.running = false;
    };
  }, []);

  const toSvgDelta = (clientX, clientY) => {
    const rect = svgRef.current?.getBoundingClientRect();
    const scaleX = rect && rect.width ? 96 / rect.width : 2;
    const scaleY = rect && rect.height ? 96 / rect.height : 2;
    return { scaleX, scaleY };
  };

  const triggerClickPulse = () => {
    const sim = simRef.current;
    sim.impulseStart = performance.now();
    sim.prevTargetX = sim.nodes[NODE_COUNT - 1].x;
    sim.prevTargetY = sim.nodes[NODE_COUNT - 1].y;
    sim.startLoop?.();
    const next = toggleTheme();
    playLampThemeSwitch(next);
    setTheme(next);
  };

  const handlePointerDown = (e) => {
    e.stopPropagation();
    const sim = simRef.current;
    const tip = sim.nodes[NODE_COUNT - 1];
    sim.dragging = true;
    sim.dragMoved = false;
    sim.dragStartX = e.clientX;
    sim.dragStartY = e.clientY;
    sim.dragTargetX = tip.x;
    sim.dragTargetY = tip.y;
    sim.prevTargetX = tip.x;
    sim.prevTargetY = tip.y;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    sim.startLoop?.();
  };

  const handlePointerMove = (e) => {
    const sim = simRef.current;
    if (!sim.dragging) return;

    const rawDx = e.clientX - sim.dragStartX;
    const rawDy = e.clientY - sim.dragStartY;
    if (Math.hypot(rawDx, rawDy) >= 4) {
      sim.dragMoved = true;
    }

    const { scaleX, scaleY } = toSvgDelta(e.clientX, e.clientY);
    const svgDx = Math.max(-30, Math.min(30, rawDx * scaleX));
    let svgDy = rawDy * scaleY;
    if (svgDy > 44) {
      svgDy = 44 + (svgDy - 44) * 0.25;
    }
    svgDy = Math.max(-18, svgDy);

    sim.dragTargetX = ANCHOR_X + svgDx;
    sim.dragTargetY = REST_END_Y + svgDy;
  };

  const handlePointerUp = (e) => {
    const sim = simRef.current;
    if (!sim.dragging) return;
    sim.dragging = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);

    if (!sim.dragMoved) {
      triggerClickPulse();
    } else {
      const stretch = Math.hypot(sim.dragTargetX - ANCHOR_X, sim.dragTargetY - ANCHOR_Y) - REST_LEN;
      if (stretch >= PULL_THRESHOLD || sim.dragTargetY - REST_END_Y >= PULL_THRESHOLD) {
        const next = toggleTheme();
        setTheme(next);
      }
      // Ensure a natural pendulum swing even on a straight-down pull
      const tip = sim.nodes[NODE_COUNT - 1];
      if (Math.abs(tip.vx) < 60 && stretch > 6) {
        const dir = tip.x !== ANCHOR_X ? Math.sign(ANCHOR_X - tip.x) : 1;
        tip.vx += dir * Math.min(170, 90 + stretch * 2.35);
      }
      sim.startLoop?.();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerClickPulse();
    }
  };

  const isLight = theme === 'light';

  return (
    <div className="relative flex flex-col items-center w-[36px] select-none pointer-events-auto">
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
        aria-pressed={!isLight}
        data-lamp-switch="true"
        data-cursor="link"
        className="group relative flex items-start justify-center w-[36px] h-[36px] cursor-grab active:cursor-grabbing focus:outline-none touch-none"
      >
        <svg
          ref={svgRef}
          width="46"
          height="46"
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible block"
        >
          <defs>
            <linearGradient id={`${uid}-shade`} x1="48" y1="18" x2="48" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isLight ? '#ffffff' : '#2a2a2a'} />
              <stop offset="100%" stopColor={isLight ? '#f7f7f7' : '#252525'} />
            </linearGradient>

            <linearGradient id={`${uid}-cap`} x1="48" y1="10" x2="48" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isLight ? '#ffffff' : '#323232'} />
              <stop offset="100%" stopColor={isLight ? '#efefef' : '#252525'} />
            </linearGradient>

            <linearGradient id={`${uid}-glass`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={isLight ? '#d9dcd8' : '#5c5e5c'} />
              <stop offset="28%" stopColor={isLight ? '#eceeed' : '#6c6e6c'} />
              <stop offset="55%" stopColor={isLight ? '#d4d8d3' : '#555755'} />
              <stop offset="82%" stopColor={isLight ? '#c6cbc5' : '#4a4c4a'} />
              <stop offset="100%" stopColor={isLight ? '#d1d5d0' : '#525452'} />
            </linearGradient>

            <radialGradient id={`${uid}-led`} cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#fffdf0" />
              <stop offset="48%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#facc15" />
            </radialGradient>

            <linearGradient id={`${uid}-glow`} x1="48" y1="50" x2="48" y2="102" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isLight ? 'rgba(250, 204, 21, 0.34)' : 'rgba(250, 204, 21, 0.48)'} />
              <stop offset="55%" stopColor={isLight ? 'rgba(250, 204, 21, 0.14)' : 'rgba(250, 204, 21, 0.20)'} />
              <stop offset="100%" stopColor="rgba(250, 204, 21, 0)" />
            </linearGradient>

            <filter id={`${uid}-beam-blur`} x="-40%" y="-20%" width="180%" height="160%">
              <feGaussianBlur stdDeviation="4.5" />
            </filter>
          </defs>

          {/* Downward streetlamp-style light cone dropping from under the shade */}
          <path
            d="M21 50 L75 50 L88 102 L8 102 Z"
            fill={`url(#${uid}-glow)`}
            filter={`url(#${uid}-beam-blur)`}
            className="pointer-events-none"
          />

          {/* Top hanging wire */}
          <line
            x1="48"
            y1="0"
            x2="48"
            y2="12"
            stroke={isLight ? '#6d6d6d' : '#6b6b6b'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Mount cap drop shadow & body */}
          <rect
            x="42"
            y="12"
            width="12"
            height="10"
            rx="3"
            fill={isLight ? 'rgba(0,0,0,0.12)' : 'rgba(0,0,0,0.5)'}
          />
          <rect
            x="42"
            y="10"
            width="12"
            height="10"
            rx="3"
            fill={`url(#${uid}-cap)`}
            stroke={isLight ? 'rgba(0,0,0,0.08)' : '#333333'}
            strokeWidth="1.2"
          />

          {/* Base glass bulb + warm yellow LED overlay */}
          <circle
            cx="48"
            cy="49"
            r="9"
            fill={`url(#${uid}-glass)`}
            stroke={isLight ? 'rgba(0,0,0,0.14)' : '#3c3e3c'}
            strokeWidth="1"
          />
          <circle
            cx="48"
            cy="49"
            r="9"
            fill={`url(#${uid}-led)`}
            className="home-lamp__led"
          />

          {/* Pull-chain cord (Verlet + spool spring physics) */}
          <path
            ref={cordRef}
            d={`M ${ANCHOR_X} ${ANCHOR_Y} L ${ANCHOR_X} ${REST_END_Y}`}
            stroke={isLight ? '#6d6d6d' : '#6b6b6b'}
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Pill-shaped glass knob rotated along cord tangent */}
          <g ref={knobRef} transform={`translate(${ANCHOR_X}, ${REST_END_Y})`}>
            <rect
              x="-5"
              y="-2"
              width="10"
              height="16"
              rx="5"
              fill={`url(#${uid}-glass)`}
              stroke={isLight ? 'rgba(0,0,0,0.16)' : '#3c3e3c'}
              strokeWidth="1"
            />
          </g>

          {/* Dome shade drop shadow */}
          <path
            d="M18 49a30 29 0 0 1 60 0a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3Z"
            fill={isLight ? 'rgba(0,0,0,0.12)' : 'rgba(0,0,0,0.5)'}
          />

          {/* Semicircular dome shade */}
          <path
            d="M18 47a30 29 0 0 1 60 0a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3Z"
            fill={`url(#${uid}-shade)`}
            stroke={isLight ? 'rgba(0,0,0,0.08)' : '#333333'}
            strokeWidth="1.4"
          />

          {/* Subtle inner rim highlight in light mode */}
          {isLight && (
            <path
              d="M21.5 47.5a26.5 25.5 0 0 1 53 0"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </svg>
      </button>
    </div>
  );
}
