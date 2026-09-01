/**
 * Procedural sound engine — zero audio assets.
 * Everything is synthesized live with the Web Audio API:
 *  - deep sub drone (two detuned oscillators through a lowpass)
 *  - evolving pad (slow filtered shimmer)
 *  - scroll wind (filtered noise, brightness/colume follow scroll velocity)
 *  - chapter tone (pitch follows tunnel depth)
 * All unlocked on first user gesture (browser autoplay policy).
 */

type Ctx = AudioContext & { _unlocked?: boolean };

class SoundEngine {
  private ctx: Ctx | null = null;
  private master: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private padGain: GainNode | null = null;
  private padFilter: BiquadFilterNode | null = null;
  private chapterOsc: OscillatorNode | null = null;
  private chapterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private analyserData: Uint8Array<ArrayBuffer> | null = null;
  private started = false;
  enabled = false;

  private ensureContext(): boolean {
    if (this.ctx) return true;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC() as Ctx;
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyserData = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));
      this.master.connect(this.analyser);
      this.master.connect(this.ctx.destination);
      return true;
    } catch {
      return false;
    }
  }

  private buildGraph() {
    if (!this.ctx || !this.master || this.started) return;
    const ctx = this.ctx;
    this.started = true;

    // ---- 1. Sub drone: two detuned oscillators → lowpass
    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.5;
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.value = 120;
    droneFilter.Q.value = 0.8;
    this.droneGain.connect(droneFilter).connect(this.master);

    const oscA = ctx.createOscillator();
    oscA.type = "sawtooth";
    oscA.frequency.value = 55;
    const oscB = ctx.createOscillator();
    oscB.type = "sawtooth";
    oscB.frequency.value = 55.6; // slow beating
    oscA.connect(this.droneGain);
    oscB.connect(this.droneGain);
    oscA.start();
    oscB.start();

    // ---- 2. Pad: high shimmer, very quiet, slow LFO on the filter
    this.padGain = ctx.createGain();
    this.padGain.gain.value = 0.05;
    this.padFilter = ctx.createBiquadFilter();
    this.padFilter.type = "bandpass";
    this.padFilter.frequency.value = 660;
    this.padFilter.Q.value = 6;
    this.padGain.connect(this.padFilter).connect(this.master);

    const padOsc = ctx.createOscillator();
    padOsc.type = "triangle";
    padOsc.frequency.value = 440;
    const padOsc2 = ctx.createOscillator();
    padOsc2.type = "triangle";
    padOsc2.frequency.value = 442.5;
    padOsc.connect(this.padGain);
    padOsc2.connect(this.padGain);
    padOsc.start();
    padOsc2.start();

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.06;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 240;
    lfo.connect(lfoGain).connect(this.padFilter.frequency);
    lfo.start();

    // ---- 3. Scroll wind: looped noise buffer → bandpass follows velocity
    const len = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = "bandpass";
    this.windFilter.frequency.value = 400;
    this.windFilter.Q.value = 0.6;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0;
    noise.connect(this.windFilter).connect(this.windGain).connect(this.master);
    noise.start();

    // ---- 4. Chapter tone: sine whose pitch follows depth
    this.chapterOsc = ctx.createOscillator();
    this.chapterOsc.type = "sine";
    this.chapterOsc.frequency.value = 220;
    this.chapterGain = ctx.createGain();
    this.chapterGain.gain.value = 0.03;
    this.chapterOsc.connect(this.chapterGain).connect(this.master);
    this.chapterOsc.start();
  }

  async enable() {
    if (!this.ensureContext()) return;
    const ctx = this.ctx!;
    this.buildGraph();
    if (ctx.state === "suspended") await ctx.resume();
    this.enabled = true;
    this.master!.gain.cancelScheduledValues(ctx.currentTime);
    this.master!.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 1.5);
  }

  disable() {
    if (!this.ctx || !this.master) return;
    this.enabled = false;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.4);
  }

  toggle() {
    if (this.enabled) this.disable();
    else void this.enable();
  }

  /** Call every frame with scroll metrics (cheap — just parameter ramps). */
  update(progress: number, velocity: number) {
    if (!this.ctx || !this.enabled || !this.windGain || !this.windFilter) return;
    const t = this.ctx.currentTime;
    const speed = Math.min(Math.abs(velocity), 60) / 60;
    // wind rises & brightens with scroll speed
    this.windGain.gain.setTargetAtTime(speed * 0.22, t, 0.12);
    this.windFilter.frequency.setTargetAtTime(300 + speed * 1400, t, 0.12);
    // chapter tone tracks tunnel depth (calmer toward the bible chapter)
    if (this.chapterOsc) {
      const calm = Math.max(0, 1 - Math.abs(progress - 0.6) / 0.06);
      const base = 180 + progress * 120;
      this.chapterOsc.frequency.setTargetAtTime(base * (1 + calm * 0.5), t, 0.3);
      this.chapterGain?.gain.setTargetAtTime(calm > 0 ? 0.05 : 0.025, t, 0.5);
    }
    // drone deepens as you descend
    this.droneGain?.gain.setTargetAtTime(0.4 + progress * 0.3, t, 0.4);
  }
  /** Overall audio energy 0..1 — read inside useFrame for audio-reactive visuals. */
  getLevel(): number {
    if (!this.analyser || !this.analyserData || !this.enabled) return 0;
    this.analyser.getByteFrequencyData(this.analyserData);
    let sum = 0;
    for (let i = 0; i < this.analyserData.length; i++) sum += this.analyserData[i];
    return Math.min(1, sum / this.analyserData.length / 140);
  }
}

export const sound = new SoundEngine();
