import { useState, useEffect } from 'react';
import { getTheme } from '../utils/theme';

function useSketchTokens() {
  const [theme, setTheme] = useState(getTheme);

  useEffect(() => {
    const handler = (e) => setTheme(e.detail || getTheme());
    window.addEventListener('themechange', handler);
    return () => window.removeEventListener('themechange', handler);
  }, []);

  const isDark = theme === 'dark';

  return isDark
    ? {
        outerBg: '#1A1810',
        outerBorder: '#C8B88A',
        outerShadow: 'rgba(0,0,0,0.45)',
        headerBorder: '#C8B88A',
        headerTitle: '#F5EDD8',
        headerSub: '#9B8F70',
        cardBg: '#211F14',
        cardBorder: '#C8B88A',
        cardShadow: 'rgba(0,0,0,0.35)',
        titleColor: '#F5EDD8',
        detailColor: '#B5A98A',
        badgeBg: '#2E2A14',
        badgeBorder: '#C8B88A',
        badgeText: '#F5EDD8',
        arrowStroke: '#C8B88A',
        outerBg2: '#16181A',
        cardBg2: '#1E2022',
      }
    : {
        outerBg: '#FDFAF0',
        outerBorder: '#2D2D2D',
        outerShadow: 'rgba(0,0,0,0.09)',
        headerBorder: '#2D2D2D',
        headerTitle: '#1a1a1a',
        headerSub: '#5a5a5a',
        cardBg: '#FFFEF5',
        cardBorder: '#2D2D2D',
        cardShadow: 'rgba(0,0,0,0.07)',
        titleColor: '#1a1a1a',
        detailColor: '#4a4a4a',
        badgeBg: '#FFF8DC',
        badgeBorder: '#2D2D2D',
        badgeText: '#1a1a1a',
        arrowStroke: '#2D2D2D',
        outerBg2: '#F8F5EC',
        cardBg2: '#FFFEF9',
      };
}

export function DesignProcessSketch({ steps = [] }) {
  const sk = useSketchTokens();
  if (!steps.length) return null;

  return (
    <div
      className="w-full mt-5 sketch-board corner-apple"
      style={{
        fontFamily: "'Caveat', cursive",
        background: sk.outerBg,
        border: `2px solid ${sk.outerBorder}`,
        borderRadius: '26px',
        boxShadow: `3px 4px 0 ${sk.outerShadow}`,
        padding: '18px 18px 14px',
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: '14px',
          borderBottom: `1.5px dashed ${sk.headerBorder}`,
          paddingBottom: '10px',
        }}
      >
        <span
          style={{
            fontSize: '17px',
            fontWeight: 700,
            color: sk.headerTitle,
            letterSpacing: '0.01em',
            lineHeight: 1.2,
          }}
        >
          ✏ Design Process Blueprint
        </span>
        <span
          style={{
            fontSize: '14px',
            color: sk.headerSub,
            marginTop: '2px',
            whiteSpace: 'nowrap',
          }}
        >
          {steps.length} stages
        </span>
      </div>

      {/* Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {steps.map((item, idx) => {
          const rotations = [0.5, -0.4, 0.6, -0.3, 0.4];
          const rot = rotations[idx % rotations.length];
          const stepNum = item.num || item.step || `0${idx + 1}`;
          return (
            <div
              key={stepNum}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div
                className="sketch-item corner-apple"
                style={{
                  width: '100%',
                  background: sk.cardBg,
                  border: `1.5px solid ${sk.cardBorder}`,
                  borderRadius: '20px',
                  padding: '10px 13px',
                  boxShadow: `2px 2px 0 ${sk.cardShadow}`,
                  rotate: `${rot}deg`,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '11px',
                }}
              >
                {/* Hand-drawn circle number */}
                <div style={{ flexShrink: 0, marginTop: '2px' }}>
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <ellipse
                      cx="14"
                      cy="14"
                      rx="12"
                      ry="12.5"
                      stroke={sk.cardBorder}
                      strokeWidth="1.8"
                      strokeDasharray="2 1.2"
                      strokeLinecap="round"
                      transform="rotate(-8 14 14)"
                    />
                    <text
                      x="14"
                      y="19"
                      textAnchor="middle"
                      style={{
                        fontFamily: "'Caveat', cursive",
                        fontSize: '14px',
                        fontWeight: 700,
                        fill: sk.titleColor,
                      }}
                    >
                      {stepNum}
                    </text>
                  </svg>
                </div>
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div
                    style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: sk.titleColor,
                      lineHeight: 1.3,
                      marginBottom: '3px',
                    }}
                  >
                    {item.title}
                  </div>
                  <div style={{ fontSize: '14.5px', color: sk.detailColor, lineHeight: 1.5 }}>
                    {item.detail}
                  </div>
                </div>
              </div>

              {/* Sketchy arrow connector */}
              {idx < steps.length - 1 && (
                <svg
                  width="22"
                  height="28"
                  viewBox="0 0 22 28"
                  fill="none"
                  className="sketch-arrow"
                  style={{ margin: '2px 0', flexShrink: 0 }}
                >
                  <path
                    d="M11 2 C10 8, 12 10, 11 16 C10.5 19, 11 21, 11 24"
                    stroke={sk.arrowStroke}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeDasharray="3 2"
                    fill="none"
                  />
                  <path
                    d="M7 20 L11 26 L15 20"
                    stroke={sk.arrowStroke}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const FLOW_HEADERS = {
  vangoq: { title: '↳ Creator Journey Map', sub: 'Prompt → Export' },
  cromur: { title: '↳ Buyer Journey Map', sub: 'Search → Download' },
  swingtradefx: { title: '↳ Trader Journey Map', sub: 'Land → Enroll' },
  altruiso: { title: '↳ Partner Journey Map', sub: 'Entry → Intake' },
};

export function UserFlowSketch({ steps = [], slug }) {
  const sk = useSketchTokens();
  if (!steps.length) return null;

  const header = FLOW_HEADERS[slug] || { title: '↳ User Journey Map', sub: 'Entry → Outcome' };

  return (
    <div
      className="w-full mt-5 sketch-board corner-apple"
      style={{
        fontFamily: "'Caveat', cursive",
        background: sk.outerBg2,
        border: `2px solid ${sk.outerBorder}`,
        borderRadius: '26px',
        boxShadow: `3px 4px 0 ${sk.outerShadow}`,
        padding: '18px 18px 14px',
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: '14px',
          borderBottom: `1.5px dashed ${sk.headerBorder}`,
          paddingBottom: '10px',
        }}
      >
        <span
          style={{
            fontSize: '17px',
            fontWeight: 700,
            color: sk.headerTitle,
            letterSpacing: '0.01em',
            lineHeight: 1.2,
          }}
        >
          {header.title}
        </span>
        <span
          style={{
            fontSize: '14px',
            color: sk.headerSub,
            marginTop: '2px',
            whiteSpace: 'nowrap',
          }}
        >
          {header.sub}
        </span>
      </div>

      {/* Flow nodes */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: '0' }}>
        {steps.map((node, idx) => {
          const rotations = [-0.4, 0.5, -0.6, 0.3, -0.5];
          const rot = rotations[idx % rotations.length];
          return (
            <div
              key={node.stage}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div
                className="sketch-item corner-apple"
                style={{
                  width: '100%',
                  background: sk.cardBg2,
                  border: `1.5px solid ${sk.cardBorder}`,
                  borderRadius: '20px',
                  padding: '10px 13px',
                  boxShadow: `2px 2px 0 ${sk.cardShadow}`,
                  rotate: `${rot}deg`,
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    marginBottom: '4px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: sk.titleColor,
                      lineHeight: 1.3,
                    }}
                  >
                    {node.title}
                  </span>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: sk.badgeText,
                      whiteSpace: 'nowrap',
                      border: `1.5px solid ${sk.badgeBorder}`,
                      borderRadius: '3px 7px 4px 5px / 5px 3px 7px 4px',
                      padding: '1px 7px',
                      background: sk.badgeBg,
                      fontFamily: "'Caveat', cursive",
                    }}
                  >
                    {node.stage}
                  </span>
                </div>
                <div style={{ fontSize: '14.5px', color: sk.detailColor, lineHeight: 1.5 }}>
                  {node.detail}
                </div>
              </div>

              {/* Sketchy wobbly arrow */}
              {idx < steps.length - 1 && (
                <svg
                  width="22"
                  height="28"
                  viewBox="0 0 22 28"
                  fill="none"
                  className="sketch-arrow"
                  style={{ margin: '2px 0', flexShrink: 0 }}
                >
                  <path
                    d="M11 2 C12 8, 10 11, 11 17 C11.5 20, 11 22, 11 24"
                    stroke={sk.arrowStroke}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeDasharray="3 2"
                    fill="none"
                  />
                  <path
                    d="M7 20 L11 26 L15 20"
                    stroke={sk.arrowStroke}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ImpactMetricsSketch({ metrics, impactComparison, devMilestones, impactStats }) {
  const sk = useSketchTokens();

  // In-development project (Vangoq Magic AI) — matching parchment Build Status sketch
  if (!metrics && devMilestones && devMilestones.length > 0) {
    return (
      <div
        className="w-full mt-5 sketch-board corner-apple"
        style={{
          fontFamily: "'Caveat', cursive",
          background: sk.outerBg2,
          border: `2px solid ${sk.outerBorder}`,
          borderRadius: '26px',
          boxShadow: `3px 4px 0 ${sk.outerShadow}`,
          padding: '18px 18px 16px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            marginBottom: '14px',
            borderBottom: `1.5px dashed ${sk.headerBorder}`,
            paddingBottom: '10px',
          }}
        >
          <span
            style={{
              fontSize: '17px',
              fontWeight: 700,
              color: sk.headerTitle,
              letterSpacing: '0.01em',
              lineHeight: 1.2,
            }}
          >
            ✦ Build Status & Milestones
          </span>
          <span
            style={{
              fontSize: '14px',
              color: sk.headerSub,
              marginTop: '2px',
              whiteSpace: 'nowrap',
            }}
          >
            In Development
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {devMilestones.map((ms, idx) => {
            const isDone = ms.status === 'done';
            const isActive = ms.status === 'active';
            const rotations = [-0.45, 0.4, -0.35, 0.5];
            return (
              <div
                key={ms.label}
                className="sketch-item corner-apple"
                style={{
                  background: isDone || isActive ? sk.badgeBg : sk.cardBg2,
                  border: `1.5px ${isDone || isActive ? 'solid' : 'dashed'} ${sk.cardBorder}`,
                  borderRadius: '20px',
                  padding: '10px 12px',
                  boxShadow: isDone || isActive ? `2px 2px 0 ${sk.cardShadow}` : 'none',
                  rotate: `${rotations[idx % rotations.length]}deg`,
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: sk.headerSub,
                  }}
                >
                  <span>0{idx + 1}</span>
                  <span>{isDone ? '✓ Done' : isActive ? '● Active' : '○ Next'}</span>
                </div>
                <div style={{ fontSize: '15.5px', fontWeight: 700, color: sk.titleColor, lineHeight: 1.25 }}>
                  {ms.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-4 mt-5">
      {/* Sketch Infographic: Key Metrics Snapshot */}
      {metrics && metrics.length > 0 && (
        <div
          className="w-full sketch-board corner-apple"
          style={{
            fontFamily: "'Caveat', cursive",
            background: sk.outerBg,
            border: `2px solid ${sk.outerBorder}`,
            borderRadius: '26px',
            boxShadow: `3px 4px 0 ${sk.outerShadow}`,
            padding: '18px 18px 16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              marginBottom: '14px',
              borderBottom: `1.5px dashed ${sk.headerBorder}`,
              paddingBottom: '10px',
            }}
          >
            <span
              style={{
                fontSize: '17px',
                fontWeight: 700,
                color: sk.headerTitle,
                letterSpacing: '0.01em',
                lineHeight: 1.2,
              }}
            >
              ◈ Key Metrics Snapshot
            </span>
            <span
              style={{
                fontSize: '14px',
                color: sk.headerSub,
                marginTop: '2px',
                whiteSpace: 'nowrap',
              }}
            >
              Verified Results
            </span>
          </div>

          <div
            className={`grid grid-cols-1 ${metrics.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-3`}
          >
            {metrics.map((m, idx) => {
              const rotations = [-0.5, 0.4, -0.35, 0.5];
              const rot = rotations[idx % rotations.length];
              const targetWidth = Math.max(12, Math.round((m.barPct || 75) * 1.15));
              return (
                <div
                  key={m.label}
                  className="sketch-item corner-apple"
                  style={{
                    background: sk.cardBg,
                    border: `1.5px solid ${sk.cardBorder}`,
                    borderRadius: '20px',
                    padding: '11px 12px 12px',
                    boxShadow: `2px 2px 0 ${sk.cardShadow}`,
                    rotate: `${rot}deg`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ fontSize: '26px', fontWeight: 700, color: sk.titleColor, lineHeight: 1.05 }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: sk.titleColor, lineHeight: 1.2 }}>
                    {m.label}
                  </div>
                  {m.note && (
                    <div style={{ fontSize: '13.5px', color: sk.detailColor, lineHeight: 1.3 }}>
                      {m.note}
                    </div>
                  )}
                  {/* Hand-drawn progress bar */}
                  <div style={{ marginTop: '5px', width: '100%' }}>
                    <svg width="100%" height="10" viewBox="0 0 120 10" preserveAspectRatio="none" fill="none">
                      <rect
                        x="1"
                        y="2"
                        width="118"
                        height="6"
                        rx="3"
                        stroke={sk.cardBorder}
                        strokeWidth="1.2"
                        strokeDasharray="3 1.5"
                      />
                      <rect
                        x="2.5"
                        y="3.2"
                        width={targetWidth}
                        data-target-width={targetWidth}
                        height="3.6"
                        rx="1.8"
                        fill={sk.cardBorder}
                        className="sketch-bar-fill"
                      />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Sketch Infographic: Measurable Impact (Before -> After) */}
      {impactComparison && (
        <div
          className="w-full sketch-board corner-apple"
          style={{
            fontFamily: "'Caveat', cursive",
            background: sk.outerBg2,
            border: `2px solid ${sk.outerBorder}`,
            borderRadius: '26px',
            boxShadow: `3px 4px 0 ${sk.outerShadow}`,
            padding: '18px 18px 16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              marginBottom: '14px',
              borderBottom: `1.5px dashed ${sk.headerBorder}`,
              paddingBottom: '10px',
            }}
          >
            <span
              style={{
                fontSize: '17px',
                fontWeight: 700,
                color: sk.headerTitle,
                letterSpacing: '0.01em',
                lineHeight: 1.2,
              }}
            >
              ✦ Measurable Impact
            </span>
            <span
              style={{
                fontSize: '14px',
                color: sk.headerSub,
                marginTop: '2px',
                whiteSpace: 'nowrap',
              }}
            >
              Before → After
            </span>
          </div>

          {/* Optional Top Impact Stat Badges */}
          {impactStats && impactStats.length > 0 && (
            <div
              className={`grid grid-cols-1 ${impactStats.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-3 mb-3.5`}
            >
              {impactStats.map((st, idx) => (
                <div
                  key={st.label}
                  className="sketch-item corner-apple"
                  style={{
                    background: sk.badgeBg,
                    border: `1.5px solid ${sk.badgeBorder}`,
                    borderRadius: '20px',
                    padding: '10px 12px',
                    boxShadow: `2px 2px 0 ${sk.cardShadow}`,
                    rotate: `${idx % 2 === 0 ? '-0.4deg' : '0.45deg'}`,
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '24px', fontWeight: 700, color: sk.badgeText, lineHeight: 1.1 }}>
                    {st.value}
                  </div>
                  <div style={{ fontSize: '14.5px', fontWeight: 600, color: sk.detailColor, lineHeight: 1.25 }}>
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Before -> After Transformation Shift */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div
              className="sketch-item corner-apple"
              style={{
                flex: 1,
                background: sk.cardBg2,
                border: `1.5px dashed ${sk.cardBorder}`,
                borderRadius: '20px',
                padding: '9px 12px',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  color: sk.headerSub,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                Before
              </div>
              <div style={{ fontSize: '15px', color: sk.detailColor, lineHeight: 1.35 }}>
                {impactComparison.before}
              </div>
            </div>

            <div className="flex justify-center shrink-0 sketch-arrow" aria-hidden="true">
              <svg className="hidden sm:block" width="28" height="20" viewBox="0 0 28 20" fill="none">
                <path
                  d="M2 10 C8 8, 15 12, 23 10"
                  stroke={sk.arrowStroke}
                  strokeWidth="1.7"
                  strokeDasharray="3 2"
                  strokeLinecap="round"
                />
                <path
                  d="M19 5 L25 10 L19 15"
                  stroke={sk.arrowStroke}
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg className="block sm:hidden" width="20" height="24" viewBox="0 0 20 24" fill="none">
                <path
                  d="M10 2 C8 8, 12 13, 10 20"
                  stroke={sk.arrowStroke}
                  strokeWidth="1.7"
                  strokeDasharray="3 2"
                  strokeLinecap="round"
                />
                <path
                  d="M5 16 L10 22 L15 16"
                  stroke={sk.arrowStroke}
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div
              className="sketch-item corner-apple"
              style={{
                flex: 1,
                background: sk.cardBg2,
                border: `1.5px solid ${sk.cardBorder}`,
                borderRadius: '20px',
                padding: '9px 12px',
                boxShadow: `2px 2px 0 ${sk.cardShadow}`,
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  color: sk.headerTitle,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                After
              </div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: sk.titleColor, lineHeight: 1.35 }}>
                {impactComparison.after}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
