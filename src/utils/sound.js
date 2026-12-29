// Warm wooden-bar + room-reverb Web Audio UI sound engine (inspired by adenekan.me)
let engine = null;
let listenersAttached = false;

const lastPlayedByKey = new Map();
const activeVoicesEndTimes = [];
const MAX_POLYPHONY = 24;

// Sound presets using resonant mallet-bar, filtered noise, and warm tone layers
const PRESETS = {
  tap: {
    level: 0.1,
    trim: 1.88,
    vary: 0.04,
    layers: [{ kind: 'bar', hz: 700, ms: 95, gain: 0.16, partials: [1, 2] }],
  },
  press: {
    level: 0.1,
    trim: 1.8,
    vary: 0.03,
    layers: [{ kind: 'bar', hz: 460, ms: 110, gain: 0.16, partials: [1, 2] }],
  },
  select: {
    level: 0.1,
    trim: 2.77,
    vary: 0.03,
    layers: [{ kind: 'bar', hz: 780, ms: 100, gain: 0.12, partials: [1, 2] }],
  },
  toggleOn: {
    level: 0.14,
    trim: 1.41,
    vary: 0.02,
    layers: [
      { kind: 'bar', hz: 523, ms: 120, gain: 0.15, partials: [1, 2] },
      { kind: 'bar', hz: 784, ms: 170, gain: 0.14, at: 60, partials: [1, 2] },
    ],
  },
  toggleOff: {
    level: 0.14,
    trim: 1.35,
    vary: 0.02,
    layers: [
      { kind: 'bar', hz: 784, ms: 120, gain: 0.13, partials: [1, 2] },
      { kind: 'bar', hz: 523, ms: 170, gain: 0.14, at: 60, partials: [1, 2] },
    ],
  },
  open: {
    level: 0.13,
    trim: 1.62,
    vary: 0.02,
    layers: [
      { kind: 'bar', hz: 440, ms: 140, gain: 0.14, partials: [1, 2] },
      { kind: 'bar', hz: 660, ms: 190, gain: 0.12, at: 60, partials: [1, 2] },
    ],
  },
  close: {
    level: 0.13,
    trim: 1.0,
    vary: 0.02,
    layers: [
      { kind: 'bar', hz: 660, ms: 120, gain: 0.12, partials: [1, 2] },
      { kind: 'bar', hz: 440, ms: 190, gain: 0.14, at: 60, partials: [1, 2] },
    ],
  },
  tick: {
    level: 0.055,
    trim: 2.6,
    vary: 0.06,
    layers: [{ kind: 'bar', hz: 1000, ms: 65, gain: 0.07, partials: [1, 2] }],
  },
};

function createRoomImpulse(ctx) {
  const length = Math.floor(0.35 * ctx.sampleRate);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const decay = 1 - i / length;
      lp = 0.78 * lp + (Math.random() * 2 - 1) * 0.22;
      data[i] = lp * decay * decay * decay * 2.2;
    }
  }
  return buffer;
}

function getEngine() {
  if (engine) {
    if (engine.ctx.state === 'suspended') {
      engine.ctx.resume().catch(() => {});
    }
    return engine;
  }
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;

  const ctx = new Ctx();

  // Master bus: Gain(0.6) -> HP(40Hz) -> LP(4200Hz) -> Dry + Convolver(0.16 wet) -> Gain(0.875) -> Limiter
  const bus = ctx.createGain();
  bus.gain.value = 0.6;

  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 40;

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 4200;
  lp.Q.value = 0.5;

  const sum = ctx.createGain();
  sum.gain.value = 0.875;

  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -6;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.001;
  limiter.release.value = 0.1;

  const room = ctx.createConvolver();
  const wet = ctx.createGain();
  wet.gain.value = 0.16;

  bus.connect(hp);
  hp.connect(lp);
  lp.connect(sum);
  lp.connect(room);
  room.connect(wet);
  wet.connect(sum);
  sum.connect(limiter);
  limiter.connect(ctx.destination);

  // Build noise buffer & warm room impulse
  const noise = ctx.createBuffer(1, 2 * ctx.sampleRate, ctx.sampleRate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) {
    nd[i] = Math.random() * 2 - 1;
  }
  room.buffer = createRoomImpulse(ctx);

  engine = { ctx, bus, noise };
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return engine;
}

function cleanupOnEnd(source, nodes) {
  source.onended = () => {
    for (const node of nodes) {
      try {
        node.disconnect();
      } catch {
        // ignore
      }
    }
    source.onended = null;
  };
}

function canPlay(ctx, key, now, endTime) {
  const prev = lastPlayedByKey.get(key);
  if (prev !== undefined && Math.abs(now - prev) < 0.024) return false;

  let writeIdx = 0;
  for (let i = 0; i < activeVoicesEndTimes.length; i++) {
    if (activeVoicesEndTimes[i] > now) {
      activeVoicesEndTimes[writeIdx++] = activeVoicesEndTimes[i];
    }
  }
  activeVoicesEndTimes.length = writeIdx;
  if (writeIdx >= MAX_POLYPHONY) return false;

  lastPlayedByKey.set(key, now);
  activeVoicesEndTimes.push(endTime);
  return true;
}

function renderLayer(eng, layer, baseTime, gainScale, pitchScale) {
  const { ctx, bus, noise } = eng;
  const start = baseTime + (layer.at ?? 0) / 1000;
  const dur = layer.ms / 1000;
  const amp = (layer.gain ?? 0.1) * gainScale;

  if (layer.kind === 'noise') {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = layer.type ?? 'bandpass';
    filter.Q.value = Math.min(layer.q ?? 1.2, 1);
    const fScale = (pitchScale / 0.5) * 0.7;
    filter.frequency.setValueAtTime(layer.hz * fScale, start);
    if (layer.to) {
      filter.frequency.exponentialRampToValueAtTime(layer.to * fScale, start + dur);
    }

    const gain = ctx.createGain();
    const atk = Math.min((layer.atk ?? 250 * dur) / 1000, 0.6 * dur);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(amp, start + atk);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    src.connect(filter).connect(gain).connect(bus);
    cleanupOnEnd(src, [src, filter, gain]);
    src.start(start, Math.random() * 1.5);
    src.stop(start + dur + 0.02);
    return;
  }

  if (layer.kind === 'tone') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = layer.wave ?? 'sine';
    osc.frequency.setValueAtTime(layer.hz * pitchScale, start);
    if (layer.to) {
      osc.frequency.exponentialRampToValueAtTime(layer.to * pitchScale, start + dur);
    }
    const atk = Math.min(Math.max(layer.atk ?? 6, 6) / 1000, 0.6 * dur);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(amp, start + atk);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    let out = osc;
    if (layer.cut) {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = layer.cut;
      osc.connect(lp);
      out = lp;
    }
    out.connect(gain).connect(bus);
    cleanupOnEnd(osc, out === osc ? [osc, gain] : [osc, out, gain]);
    osc.start(start);
    osc.stop(start + dur + 0.02);
    return;
  }

  // Resonant wooden/glass mallet bar physical model
  const lowBoost = Math.min(1.8, Math.max(1, 300 / (layer.hz * pitchScale)));
  const partials = (layer.partials ?? [1, 2.76, 5.4]).slice(0, 3);

  partials.forEach((ratio, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const partialDur = dur / (1 + 1.8 * idx);
    const freq = layer.hz * pitchScale * ratio;

    osc.type = layer.wave ?? 'sine';
    osc.frequency.setValueAtTime(freq * (idx === 0 ? 1.03 : 1), start);
    osc.frequency.exponentialRampToValueAtTime(freq, start + 0.04);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime((amp * lowBoost) / (1 + 2.2 * idx), start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + partialDur);

    osc.connect(gain).connect(bus);
    cleanupOnEnd(osc, [osc, gain]);
    osc.start(start);
    osc.stop(start + partialDur + 0.02);
  });

  // Short low-passed mallet strike transient
  if (noise) {
    const src = ctx.createBufferSource();
    src.buffer = noise;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = Math.min(layer.hz * pitchScale * 3, 1800);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.16 * amp, start + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.02);

    src.connect(lp).connect(gain).connect(bus);
    cleanupOnEnd(src, [src, lp, gain]);
    src.start(start, Math.random() * 1.5);
    src.stop(start + 0.03);
  }
}

export function playPreset(name, options = {}) {
  const preset = PRESETS[name];
  if (!preset) return;
  const eng = getEngine();
  if (!eng) return;

  const { ctx } = eng;
  if (ctx.state !== 'running' && !options.allowSuspended) return;

  try {
    const now = ctx.currentTime;
    const maxDur = Math.max(
      ...preset.layers.map((l) => (l.at ?? 0) / 1000 + l.ms / 1000 + (l.kind === 'bar' ? 0.03 : 0.02))
    );
    if (!canPlay(ctx, name, now, now + maxDur)) return;

    const jitter = preset.vary ? 1 + (Math.random() * 2 - 1) * preset.vary : 1;
    const gainScale = preset.level * preset.trim * (options.gain ?? 1);
    const pitchScale = 0.5 * jitter * (options.pitch ?? 1);

    for (const layer of preset.layers) {
      renderLayer(eng, layer, now, gainScale, pitchScale);
    }
  } catch {
    // ignore Web Audio errors
  }
}

export function getSoundEnabled() {
  if (typeof window === 'undefined') return true;
  try {
    return localStorage.getItem('portfolio_sound') !== 'off';
  } catch {
    return true;
  }
}

export function playSoftClick(isPrimary = false) {
  playPreset(isPrimary ? 'select' : 'tap');
}

export function playContainerClick() {
  playPreset('press');
}

export function playLampThemeSwitch(nextTheme) {
  if (!getSoundEnabled()) return;
  playPreset(nextTheme === 'light' ? 'toggleOn' : 'toggleOff', { allowSuspended: true });
}

export function playScrollTick(speedNorm = 0.4) {
  const pitch = 0.94 + Math.max(0, Math.min(1, speedNorm)) * 0.14;
  playPreset('tick', { pitch, gain: 0.72 });
}

export function playToggleChime(enabled) {
  playPreset(enabled ? 'toggleOn' : 'toggleOff', { allowSuspended: true });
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

  // Unlock AudioContext on first gesture and play adenekan-style wooden bar sounds for buttons & containers
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!getSoundEnabled()) return;
      getEngine();

      // Skip lamp switch (plays dedicated toggleOn/toggleOff) and sound toggle (plays toggle chime)
      if (e.target?.closest?.('[data-sound-toggle="true"], [data-lamp-switch="true"]')) {
        return;
      }

      const buttonTarget = e.target?.closest?.('button, a, [role="button"]');
      if (buttonTarget) {
        const isPrimary =
          buttonTarget.classList?.contains('cta-tactile-btn') || buttonTarget.tagName === 'A';
        playSoftClick(isPrimary);
        return;
      }

      const containerTarget = e.target?.closest?.(
        '.snapshot-card, .work-sticker-row, .process-sticker-card, .cs-sticker-node, .sketch-board, .sketch-item, [data-cursor="view"], [data-cursor="link"]'
      );
      if (containerTarget) {
        playContainerClick();
      }
    },
    { passive: true }
  );

  // Subtle wooden detent ticks while scrolling Home or overlay pages (Work, About, Case Study, Preview)
  const lastScrollTopByTarget = new WeakMap();
  let lastWindowY = window.scrollY || 0;
  let accumulatedDelta = 0;
  let lastTickTime = 0;
  const SCROLL_TICK_STEP = 115;
  const MIN_TICK_INTERVAL_MS = 55;

  const onAnyScroll = (e) => {
    if (!getSoundEnabled()) return;
    const target = e.target;
    let delta = 0;

    if (target === document || target === document.documentElement || target === window) {
      const y = window.scrollY || 0;
      delta = Math.abs(y - lastWindowY);
      lastWindowY = y;
    } else if (target && typeof target.scrollTop === 'number') {
      const prev = lastScrollTopByTarget.get(target);
      const curr = target.scrollTop;
      lastScrollTopByTarget.set(target, curr);
      if (prev === undefined) return;
      delta = Math.abs(curr - prev);
    }

    if (delta <= 0 || delta > 1200) return;

    accumulatedDelta += delta;
    const now = performance.now();
    if (accumulatedDelta >= SCROLL_TICK_STEP && now - lastTickTime >= MIN_TICK_INTERVAL_MS) {
      const speedNorm = Math.min(1, accumulatedDelta / 320);
      accumulatedDelta = 0;
      lastTickTime = now;
      playScrollTick(speedNorm);
    }
  };

  document.addEventListener('scroll', onAnyScroll, { passive: true, capture: true });
}
