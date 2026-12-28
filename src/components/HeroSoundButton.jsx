import { useState, useEffect } from 'react';
import { getSoundEnabled, toggleSound, ensureGlobalClickSounds } from '../utils/sound';

export default function HeroSoundButton() {
  const [enabled, setEnabled] = useState(getSoundEnabled);

  useEffect(() => {
    ensureGlobalClickSounds();
    const handler = (e) => setEnabled(Boolean(e.detail));
    window.addEventListener('soundchange', handler);
    return () => window.removeEventListener('soundchange', handler);
  }, []);

  const handleClick = () => {
    const next = toggleSound();
    setEnabled(next);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      data-sound-toggle="true"
      data-cursor="link"
      aria-label={enabled ? 'Mute UI sounds' : 'Enable UI sounds'}
      aria-pressed={enabled}
      style={
        enabled
          ? { backgroundColor: '#0a6cff', color: '#FFFFFF' }
          : undefined
      }
      className="group sticker-icon-btn !w-[30px] !h-[30px] !rounded-[12px] !outline-none !shadow-none shrink-0"
    >
      <span
        className="social-tooltip pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-2.5 inline-flex items-center h-[26px] px-[10px] text-[12px] font-normal leading-none whitespace-nowrap opacity-0 scale-[0.85] group-hover:opacity-100 group-hover:scale-100 z-50"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {enabled ? 'Sound on' : 'Sound off'}
      </span>

      {enabled ? (
        <svg
          width="13.5"
          height="13.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      ) : (
        <svg
          width="13.5"
          height="13.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="22" y1="9" x2="16" y2="15" />
          <line x1="16" y1="9" x2="22" y2="15" />
        </svg>
      )}
    </button>
  );
}
