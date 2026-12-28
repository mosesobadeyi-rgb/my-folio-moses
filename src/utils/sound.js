// Lightweight Web Audio UI sound effects manager (zero external audio files needed)
let audioCtx = null;
let listenersAttached = false;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function getSoundEnabled() {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem('portfolio_sound') === 'on';
  } catch {
    return false;
  }
}

export function playSoftClick(pitch = 620) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.62, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  } catch {
    // ignore audio context errors
  }
}

export function playToggleChime(enabled) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const notes = enabled ? [520, 780] : [480, 340];
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.06, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.085);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.09);
    });
  } catch {
    // ignore
  }
}

export function toggleSound() {
  const next = !getSoundEnabled();
  try {
    localStorage.setItem('portfolio_sound', next ? 'on' : 'off');
  } catch {
    // ignore
  }
  playToggleChime(next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('soundchange', { detail: next }));
  }
  return next;
}

export function ensureGlobalClickSounds() {
  if (typeof window === 'undefined' || listenersAttached) return;
  listenersAttached = true;

  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!getSoundEnabled()) return;
      const target = e.target?.closest?.('button, a, [data-cursor="link"], [data-cursor="view"]');
      if (!target || target.dataset.soundToggle === 'true') return;
      playSoftClick(target.tagName === 'A' ? 680 : 600);
    },
    { passive: true }
  );
}
