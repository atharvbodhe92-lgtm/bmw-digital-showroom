let ctx = null;

function ensureCtx() {
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

// Cold start ignition roar or EV startup chime
export function playIgnitionSound(type = "v8") {
  const c = ensureCtx();
  if (!c) return;
  const now = c.currentTime;

  if (type === "ev") {
    // BMW IconicSounds Electric sci-fi swell
    [220, 329.63, 440, 659.25].forEach((freq, i) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * 0.7, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.9);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.06 / (i + 1), now + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 1.45);
    });
    return;
  }

  // Deep BMW V8 / Inline-6 cold start growl
  const baseFreq = type === "v8" ? 52 : 68;
  const filter = c.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(220, now);
  filter.frequency.exponentialRampToValueAtTime(920, now + 0.35);
  filter.frequency.exponentialRampToValueAtTime(260, now + 1.25);

  const master = c.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.exponentialRampToValueAtTime(0.22, now + 0.14);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

  filter.connect(master);
  master.connect(c.destination);

  [baseFreq, baseFreq * 1.5, baseFreq * 2.02].forEach((f, idx) => {
    const osc = c.createOscillator();
    osc.type = idx === 0 ? "sawtooth" : "triangle";
    osc.frequency.setValueAtTime(f * 0.85, now);
    osc.frequency.exponentialRampToValueAtTime(f * 2.35, now + 0.38);
    osc.frequency.exponentialRampToValueAtTime(f * 1.05, now + 1.25);
    osc.connect(filter);
    osc.start(now);
    osc.stop(now + 1.4);
  });
}

// Launch Control continuous acceleration sweep
export function playLaunchSweep(type = "v8", durationSec = 2.6) {
  const c = ensureCtx();
  if (!c) return;
  const now = c.currentTime;

  const filter = c.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(type === "ev" ? 600 : 320, now);
  filter.frequency.exponentialRampToValueAtTime(type === "ev" ? 2800 : 1650, now + durationSec);

  const gain = c.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(type === "ev" ? 0.1 : 0.2, now + 0.2);
  gain.gain.setValueAtTime(type === "ev" ? 0.09 : 0.18, now + durationSec - 0.35);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.15);

  filter.connect(gain);
  gain.connect(c.destination);

  const freqs = type === "ev" ? [140, 280, 420] : type === "v8" ? [58, 87, 116] : [72, 108, 144];

  freqs.forEach((startF, idx) => {
    const osc = c.createOscillator();
    osc.type = type === "ev" ? "sine" : idx === 0 ? "sawtooth" : "square";
    osc.frequency.setValueAtTime(startF, now);
    // Simulate aggressive climb + upshift drop for ICE engines
    if (type !== "ev") {
      osc.frequency.exponentialRampToValueAtTime(startF * 3.1, now + durationSec * 0.48);
      osc.frequency.setValueAtTime(startF * 2.1, now + durationSec * 0.51);
      osc.frequency.exponentialRampToValueAtTime(startF * 3.8, now + durationSec);
    } else {
      osc.frequency.exponentialRampToValueAtTime(startF * 3.4, now + durationSec);
    }
    osc.connect(filter);
    osc.start(now);
    osc.stop(now + durationSec + 0.2);
  });
}