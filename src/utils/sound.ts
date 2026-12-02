const KOMUZ_TRACK_URL =
  '/assets/aistudio/Kg_Mafia_-_Komuz__Trap_Remix___bazamp3.com_.mp3_435a980e.mpeg';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private musicEnabled = true;
  private komuzAudio: HTMLAudioElement | null = null;

  public setEnabled(value: boolean) {
    this.enabled = value;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setMusicEnabled(value: boolean) {
    this.musicEnabled = value;
    if (!value) {
      this.stopKomuzMelody();
    }
  }

  public isMusicEnabled(): boolean {
    return this.musicEnabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private getSfxContext(): AudioContext | null {
    if (!this.enabled) return null;
    return this.ensureContext();
  }

  private getKomuzAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.komuzAudio) {
      const audio = new Audio(KOMUZ_TRACK_URL);
      audio.loop = true;
      audio.volume = 0.28;
      audio.preload = 'auto';
      this.komuzAudio = audio;
    }
    return this.komuzAudio;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainLevel = 0.12,
    delay = 0
  ) {
    const ctx = this.getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public startKomuzMelody() {
    if (!this.musicEnabled) return;
    const audio = this.getKomuzAudio();
    if (!audio) return;

    audio.volume = 0.28;
    if (audio.paused) {
      void audio.play().catch(() => {
        // Ignore browser autoplay block until next user interaction
      });
    }
  }

  public stopKomuzMelody() {
    if (!this.komuzAudio) return;
    this.komuzAudio.pause();
    this.komuzAudio.currentTime = 0;
  }

  public playClick() {
    this.playTone(620, 0.06, 'triangle', 0.08);
  }

  public playStart() {
    this.playTone(440, 0.09, 'triangle', 0.08, 0);
    this.playTone(554.37, 0.09, 'triangle', 0.08, 0.07);
    this.playTone(659.25, 0.14, 'triangle', 0.09, 0.14);
  }

  public playTick(urgent = false) {
    this.playTone(urgent ? 880 : 520, urgent ? 0.07 : 0.04, 'sine', urgent ? 0.07 : 0.035);
  }

  public playCorrect(streak = 1) {
    const pitchBoost = Math.min(streak - 1, 4) * 30;
    this.playTone(523.25 + pitchBoost, 0.14, 'triangle', 0.12, 0);
    this.playTone(659.25 + pitchBoost, 0.14, 'triangle', 0.12, 0.08);
    this.playTone(783.99 + pitchBoost, 0.24, 'sine', 0.14, 0.16);
  }

  public playWrong() {
    this.playTone(260, 0.16, 'sawtooth', 0.07, 0);
    this.playTone(196, 0.26, 'sawtooth', 0.07, 0.12);
  }

  public playTimeout() {
    this.playTone(330, 0.12, 'square', 0.05, 0);
    this.playTone(262, 0.24, 'square', 0.05, 0.13);
  }

  public playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, idx === notes.length - 1 ? 0.35 : 0.14, 'triangle', 0.12, idx * 0.09);
    });
  }
}

export const soundEngine = new SoundEngine();
