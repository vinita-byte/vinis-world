// Small WebAudio sounds so no files are needed yet. Real tracks and recorded sounds replace these later.
export const SOUND_KEY = "vw-sound";
export const TICKET_KEY = "vw-ticket";

let ctx: AudioContext | null = null;
export function burst(seconds: number, highpass: number, volume: number) {
  try {
    ctx ??= new AudioContext();
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2 * volume;
    const src = ctx.createBufferSource();
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass"; hp.frequency.value = highpass;
    src.buffer = buf; src.connect(hp).connect(ctx.destination); src.start();
  } catch { /* audio blocked is fine */ }
}
export const rustle = () => burst(0.25, 2500, 0.3);
export const radioStatic = () => burst(0.5, 800, 0.18);
