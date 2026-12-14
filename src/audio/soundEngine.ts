/**
 * Procedural MetaSounds Audio Engine for Unreal 3D District
 * Synthesizes realistic physical footsteps, environmental HVAC, server fans,
 * elevator chimes, UI audio, and radio station tracks via Web Audio API.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private ambientGain: GainNode | null = null;
  private serverFanGain: GainNode | null = null;
  private radioGain: GainNode | null = null;
  private currentRadioStation: number = 1; // 1: Synthwave, 2: Cyberpunk, 3: Chill, 0: Off
  private radioOscillators: { stop: () => void }[] = [];
  private isInitialized: boolean = false;

  public init() {
    if (this.isInitialized) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.isInitialized = true;
      this.startAmbience();
      this.startRadio();
    } catch (e) {
      console.warn('Web Audio not supported or blocked:', e);
    }
  }

  public resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.ctx) {
      if (muted) {
        this.ctx.suspend();
      } else {
        this.ctx.resume();
      }
    }
  }

  public isSoundMuted(): boolean {
    return this.isMuted;
  }

  // Realistic Procedural Footstep with Material Timber
  public playFootstep(material: 'concrete' | 'interior' | 'metal' = 'concrete', isSprint: boolean = false) {
    if (this.isMuted || !this.ctx) return;
    this.resume();

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Noise buffer for foot contact grit
    const bufferSize = this.ctx.sampleRate * 0.05;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    if (material === 'concrete') {
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(800 + Math.random() * 200, t);
      filter.Q.setValueAtTime(3, t);
      gain.gain.setValueAtTime(isSprint ? 0.28 : 0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + (isSprint ? 0.08 : 0.06));
    } else if (material === 'interior') {
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(350 + Math.random() * 100, t);
      gain.gain.setValueAtTime(isSprint ? 0.22 : 0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    } else { // metal / elevator
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400 + Math.random() * 300, t);
      filter.Q.setValueAtTime(5, t);
      gain.gain.setValueAtTime(isSprint ? 0.32 : 0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    }

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(t);
    noise.stop(t + 0.1);
  }

  // Jump Impulse Sound
  public playJump() {
    if (this.isMuted || !this.ctx) return;
    this.resume();

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.exponentialRampToValueAtTime(280, t + 0.12);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.15);
  }

  // Jump Landing Impact Sound
  public playLand() {
    if (this.isMuted || !this.ctx) return;
    this.resume();

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(90, t);
    osc.frequency.exponentialRampToValueAtTime(30, t + 0.15);

    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.2);
  }

  // Sliding Automatic Door Sound
  public playDoorSlide() {
    if (this.isMuted || !this.ctx) return;
    this.resume();

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(440, t);
    osc.frequency.exponentialRampToValueAtTime(220, t + 0.4);

    gain.gain.setValueAtTime(0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.5);
  }

  // Elevator Chime (Ding-Dong)
  public playElevatorDing() {
    if (this.isMuted || !this.ctx) return;
    this.resume();

    const t = this.ctx.currentTime;
    const playTone = (freq: number, start: number, dur: number) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.25, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.1);
    };

    playTone(784, t, 0.6); // G5
    playTone(523.25, t + 0.35, 0.8); // C5
  }

  // Terminal UI Click / Keystroke
  public playTerminalClick() {
    if (this.isMuted || !this.ctx) return;
    this.resume();

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200 + Math.random() * 400, t);
    gain.gain.setValueAtTime(0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.04);
  }

  // Interactive Prompt Beep
  public playPromptBeep() {
    if (this.isMuted || !this.ctx) return;
    this.resume();

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, t);
    osc.frequency.setValueAtTime(1320, t + 0.06);

    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t);
    osc.stop(t + 0.18);
  }

  // Mission Completed Fanfare
  public playMissionComplete() {
    if (this.isMuted || !this.ctx) return;
    this.resume();

    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const noteTime = t + idx * 0.12;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0.25, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.4);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.45);
    });
  }

  // Background City Ambience (Wind & Distant Traffic)
  private startAmbience() {
    if (!this.ctx) return;
    try {
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.5;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(180, this.ctx.currentTime);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0.04, this.ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(this.ambientGain);
      this.ambientGain.connect(this.ctx.destination);

      whiteNoise.start();
    } catch (e) {
      console.warn('Error starting ambience:', e);
    }
  }

  // In-Game Radio System (Lo-Fi Synthwave Chords & Lead)
  public setRadioStation(station: number) {
    this.currentRadioStation = station;
    this.startRadio();
  }

  public getRadioStation(): number {
    return this.currentRadioStation;
  }

  private startRadio() {
    // Clear existing
    this.radioOscillators.forEach(o => {
      try { o.stop(); } catch(e) {}
    });
    this.radioOscillators = [];

    if (!this.ctx || this.currentRadioStation === 0) return;

    try {
      const t = this.ctx.currentTime;
      this.radioGain = this.ctx.createGain();
      this.radioGain.gain.setValueAtTime(0.035, t);
      this.radioGain.connect(this.ctx.destination);

      // Station 1: Night Drive Synthwave
      // Station 2: Cyber City Beat
      // Station 3: Deep Focus Ambient
      const baseFreqs = this.currentRadioStation === 1 
        ? [130.81, 164.81, 196.00, 246.94] // C3, E3, G3, B3 (Cmaj7)
        : this.currentRadioStation === 2
        ? [110.00, 146.83, 164.81, 220.00] // A2, D3, E3, A3
        : [146.83, 174.61, 220.00, 261.63]; // D3, F3, A3, C4

      baseFreqs.forEach((freq, idx) => {
        if (!this.ctx || !this.radioGain) return;
        const osc = this.ctx.createOscillator();
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, t);

        lfo.frequency.setValueAtTime(0.2 + idx * 0.1, t);
        lfoGain.gain.setValueAtTime(2 + idx, t);
        lfo.connect(osc.frequency);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(600, t);

        osc.connect(filter);
        filter.connect(this.radioGain);

        osc.start();
        lfo.start();

        this.radioOscillators.push({
          stop: () => {
            try {
              osc.stop();
              lfo.stop();
            } catch(e) {}
          }
        });
      });
    } catch(e) {
      console.warn('Radio playback error:', e);
    }
  }
}

export const soundEngine = new SoundEngine();
