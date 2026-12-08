/**
 * Lightweight Web Audio API synthesizer for:
 * 1. Continuous relaxing ocean waves & soft coastal wind ambience
 * 2. Crisp origami paper fold rustles ('kağıt hışırtısı')
 * 3. Gentle ocean wave splashes ('dalga sesi')
 */

let audioCtx: AudioContext | null = null;
let lastWakeTime = 0;

interface AmbienceNodes {
  source: AudioBufferSourceNode;
  masterGain: GainNode;
  surfLfo: OscillatorNode;
  breezeLfo: OscillatorNode;
}

let activeAmbience: AmbienceNodes | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    // Warm pink/brown noise smoothing for natural ocean & paper textures
    data[i] = (lastOut + 0.12 * white) / 1.12;
    lastOut = data[i];
  }
  // Smooth crossfade at loop seam so 6s ambient loop has zero clicks
  const fadeSamples = Math.min(2048, Math.floor(length * 0.05));
  for (let i = 0; i < fadeSamples; i++) {
    const t = i / fadeSamples;
    data[i] *= t;
    data[length - 1 - i] *= t;
  }
  return buffer;
}

/**
 * Start a soothing continuous ocean surf + gentle coastal breeze ambient soundscape.
 */
export function startOceanAmbience(): void {
  const ctx = getAudioContext();
  if (!ctx || activeAmbience) return;

  const now = ctx.currentTime;
  const buffer = createNoiseBuffer(ctx, 6);

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  // Layer 1: Rhythmic rolling ocean waves (slow ~0.11 Hz swell)
  const surfFilter = ctx.createBiquadFilter();
  surfFilter.type = 'lowpass';
  surfFilter.frequency.setValueAtTime(340, now);
  surfFilter.Q.value = 0.7;

  const surfLfo = ctx.createOscillator();
  surfLfo.type = 'sine';
  surfLfo.frequency.setValueAtTime(0.11, now);

  const surfFilterMod = ctx.createGain();
  surfFilterMod.gain.setValueAtTime(210, now);
  surfLfo.connect(surfFilterMod);
  surfFilterMod.connect(surfFilter.frequency);

  const surfGain = ctx.createGain();
  surfGain.gain.setValueAtTime(0.11, now);

  const surfAmpMod = ctx.createGain();
  surfAmpMod.gain.setValueAtTime(0.055, now);
  surfLfo.connect(surfAmpMod);
  surfAmpMod.connect(surfGain.gain);

  // Layer 2: Soft coastal wind breeze (~0.07 Hz drift)
  const breezeFilter = ctx.createBiquadFilter();
  breezeFilter.type = 'bandpass';
  breezeFilter.frequency.setValueAtTime(520, now);
  breezeFilter.Q.value = 0.65;

  const breezeLfo = ctx.createOscillator();
  breezeLfo.type = 'sine';
  breezeLfo.frequency.setValueAtTime(0.07, now);

  const breezeFreqMod = ctx.createGain();
  breezeFreqMod.gain.setValueAtTime(160, now);
  breezeLfo.connect(breezeFreqMod);
  breezeFreqMod.connect(breezeFilter.frequency);

  const breezeGain = ctx.createGain();
  breezeGain.gain.setValueAtTime(0.035, now);

  // Master ambience fade-in
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(0.75, now + 0.8);

  source.connect(surfFilter);
  surfFilter.connect(surfGain);
  surfGain.connect(masterGain);

  source.connect(breezeFilter);
  breezeFilter.connect(breezeGain);
  breezeGain.connect(masterGain);

  masterGain.connect(ctx.destination);

  source.start(now);
  surfLfo.start(now);
  breezeLfo.start(now);

  activeAmbience = { source, masterGain, surfLfo, breezeLfo };
}

/**
 * Smoothly fade out and stop the continuous ocean ambience.
 */
export function stopOceanAmbience(): void {
  if (!activeAmbience || !audioCtx) return;
  const nodes = activeAmbience;
  activeAmbience = null;

  const now = audioCtx.currentTime;
  try {
    nodes.masterGain.gain.cancelScheduledValues(now);
    nodes.masterGain.gain.setValueAtTime(nodes.masterGain.gain.value, now);
    nodes.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
    window.setTimeout(() => {
      try {
        nodes.source.stop();
        nodes.surfLfo.stop();
        nodes.breezeLfo.stop();
      } catch {
        // already stopped
      }
    }, 450);
  } catch {
    // ignore cleanup error
  }
}

/**
 * Crisp, gentle paper fold rustle sound ('kağıt hışırtısı').
 */
export function playPaperRustle(muted = false): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.16;
  const source = ctx.createBufferSource();
  source.buffer = createNoiseBuffer(ctx, duration);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1650, now);
  filter.frequency.exponentialRampToValueAtTime(2900, now + 0.08);
  filter.frequency.exponentialRampToValueAtTime(1400, now + duration);
  filter.Q.value = 1.5;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.18, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.06, now + 0.075);
  gain.gain.exponentialRampToValueAtTime(0.11, now + 0.105);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  source.start(now);
  source.stop(now + duration);
}

/**
 * Soft ocean wave swell & splash sound ('hafif dalga sesi').
 */
export function playWaveSplash(muted = false, intensity = 1): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.38;
  const clamped = Math.max(0.35, Math.min(1.2, intensity));

  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, duration);

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.setValueAtTime(240, now);
  lowpass.frequency.exponentialRampToValueAtTime(680, now + 0.12);
  lowpass.frequency.exponentialRampToValueAtTime(190, now + duration);
  lowpass.Q.value = 0.85;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.001, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.14 * clamped, now + 0.06);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noise.connect(lowpass);
  lowpass.connect(noiseGain);
  noiseGain.connect(ctx.destination);

  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(135, now);
  osc.frequency.exponentialRampToValueAtTime(82, now + 0.18);

  const oscGain = ctx.createGain();
  oscGain.gain.setValueAtTime(0.001, now);
  oscGain.gain.exponentialRampToValueAtTime(0.03 * clamped, now + 0.03);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + duration);
  osc.start(now);
  osc.stop(now + 0.22);
}

/**
 * Throttled gentle water wake sound while dragging the ship across the waves.
 */
export function playThrottledWake(muted = false): void {
  if (muted) return;
  const nowMs = performance.now();
  if (nowMs - lastWakeTime < 220) return;
  lastWakeTime = nowMs;
  playWaveSplash(false, 0.45);
}
