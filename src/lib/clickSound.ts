/**
 * Cute click sounds, synthesised with the Web Audio API (no audio files to download).
 * The mute choice is remembered in localStorage and shared through a tiny store,
 * so the nav toggle and the global click listener stay in sync.
 */
const KEY = 'soundMuted';

let muted = (() => {
  try { return localStorage.getItem(KEY) === 'true'; } catch { return false; }
})();
const listeners = new Set<() => void>();

export const soundStore = {
  isMuted: () => muted,
  setMuted: (value: boolean) => {
    muted = value;
    try { localStorage.setItem(KEY, String(value)); } catch { /* private mode: keep it in memory */ }
    listeners.forEach((l) => l());
  },
  subscribe: (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; },
};

let ctx: AudioContext | null = null;
const audio = () => {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
};

/** one soft note: a quick pitch glide with a bouncy envelope */
const note = (c: AudioContext, freq: number, { at = 0, dur = 0.14, type = 'sine' as OscillatorType, glide = 1.5, vol = 0.12 } = {}) => {
  const t = c.currentTime + at;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(freq * glide, t + dur * 0.6);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
};

// a happy pentatonic scale, so random notes always sound nice together
const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
const pick = () => SCALE[Math.floor(Math.random() * SCALE.length)];

export type SoundKind = 'pop' | 'tap' | 'pluck' | 'water' | 'chime';

export const playSound = (kind: SoundKind = 'pop') => {
  if (muted) return;
  const c = audio();
  if (!c) return;
  switch (kind) {
    case 'tap': // clicks on empty space: tiny and quiet
      note(c, pick() * 1.5, { dur: 0.06, vol: 0.04, glide: 1.2 });
      break;
    case 'pluck': // pulling a daisy petal
      note(c, pick() * 1.25, { dur: 0.12, type: 'triangle', glide: 0.7, vol: 0.1 });
      break;
    case 'water': // the watering can: a little "bloop bloop"
      note(c, 420, { dur: 0.12, glide: 2.2, vol: 0.11 });
      note(c, 560, { at: 0.09, dur: 0.12, glide: 2.2, vol: 0.09 });
      break;
    case 'chime': // sound switched back on
      note(c, 659.25, { dur: 0.16, type: 'triangle', glide: 1.01, vol: 0.09 });
      note(c, 987.77, { at: 0.08, dur: 0.22, type: 'triangle', glide: 1.01, vol: 0.08 });
      break;
    default: // buttons and links: a bubbly "boop"
      note(c, pick(), { dur: 0.13, glide: 1.6, vol: 0.11 });
      note(c, pick() * 2, { at: 0.02, dur: 0.08, type: 'triangle', glide: 1.2, vol: 0.03 });
  }
};
