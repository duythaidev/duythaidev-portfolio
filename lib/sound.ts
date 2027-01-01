type TickOptions = { gesture?: boolean; volume?: number };

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let lastTick = -1;

function getContext(): AudioContext | null {
  if (typeof window === "undefined" || typeof AudioContext === "undefined") return null;
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

function makeNoise(context: AudioContext): AudioBuffer {
  const buffer = context.createBuffer(1, Math.ceil(0.04 * context.sampleRate), context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = 2 * Math.random() - 1;
  return buffer;
}

function emit(context: AudioContext, volume: number): void {
  const now = context.currentTime;
  if (now - lastTick < 0.04) return;
  lastTick = now;
  noise ??= makeNoise(context);

  const source = context.createBufferSource();
  source.buffer = noise;
  const highpass = context.createBiquadFilter();
  highpass.type = "highpass";
  highpass.frequency.value = 2500;
  const peak = context.createBiquadFilter();
  peak.type = "peaking";
  peak.frequency.value = 5200;
  peak.Q.value = 2;
  peak.gain.value = 8;
  const noiseGain = context.createGain();
  noiseGain.gain.setValueAtTime(0.22 * volume, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);
  source.connect(highpass).connect(peak).connect(noiseGain).connect(context.destination);
  source.start(now);
  source.stop(now + 0.015);

  const osc = context.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(4200, now);
  osc.frequency.exponentialRampToValueAtTime(2600, now + 0.01);
  const oscGain = context.createGain();
  oscGain.gain.setValueAtTime(0.07 * volume, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.01);
  osc.connect(oscGain).connect(context.destination);
  osc.start(now);
  osc.stop(now + 0.012);
}

export function playTick({ gesture = false, volume = 1 }: TickOptions = {}): void {
  const context = getContext();
  if (!context) return;
  if (context.state === "running") emit(context, volume);
  else if (gesture)
    void context
      .resume()
      .then(() => emit(context, volume))
      .catch(() => undefined);
}

export function unlockAudio(): void {
  const context = getContext();
  if (context?.state === "suspended") void context.resume().catch(() => undefined);
}

export function closeAudio(): void {
  void ctx?.close().catch(() => undefined);
  ctx = null;
  noise = null;
  lastTick = -1;
}
