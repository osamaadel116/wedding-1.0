/**
 * Wedding Background Music & Romantic Web Audio Synthesizer Engine
 * 
 * Provides dual capability:
 * 1. Plays custom audio file / URL from config (e.g. mp3/aac)
 * 2. If the external file is unavailable or fails to load, gracefully falls back to
 *    a custom romantic acoustic piano/harp chord progression generated via Web Audio API.
 */

class WeddingAudioManager {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private isMuted: boolean = false;
  private volume: number = 0.5;
  private isUsingSynthFallback: boolean = false;
  private synthIntervalId: any = null;
  private currentSrc: string = '';
  private listeners: Set<(playing: boolean, muted: boolean, usingFallback: boolean) => void> = new Set();

  constructor() {
    // Initialized on user interaction
  }

  public init(src: string, defaultVolume = 0.5) {
    this.currentSrc = src;
    this.volume = defaultVolume;

    if (typeof window !== 'undefined') {
      try {
        if (!this.audioEl && src) {
          this.audioEl = new Audio();
          this.audioEl.src = src;
          this.audioEl.loop = true;
          this.audioEl.volume = this.volume;
          this.audioEl.preload = 'auto';

          this.audioEl.addEventListener('playing', () => {
            this.isPlaying = true;
            this.isUsingSynthFallback = false;
            this.notify();
          });

          this.audioEl.addEventListener('pause', () => {
            this.isPlaying = false;
            this.notify();
          });

          this.audioEl.addEventListener('error', () => {
            console.info('External audio track unavailable or blocked by CORS. Using romantic ambient soundscape synthesis.');
            if (this.isPlaying) {
              this.startSynth();
            }
          });
        }
      } catch (err) {
        console.warn('Audio element initialization error:', err);
      }
    }
  }

  public subscribe(listener: (playing: boolean, muted: boolean, usingFallback: boolean) => void) {
    this.listeners.add(listener);
    listener(this.isPlaying, this.isMuted, this.isUsingSynthFallback);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((l) => l(this.isPlaying, this.isMuted, this.isUsingSynthFallback));
  }

  public async play(): Promise<boolean> {
    try {
      if (this.audioEl && this.currentSrc) {
        this.audioEl.muted = this.isMuted;
        this.audioEl.volume = this.volume;
        const playPromise = this.audioEl.play();
        if (playPromise !== undefined) {
          await playPromise;
          this.isPlaying = true;
          this.isUsingSynthFallback = false;
          this.notify();
          return true;
        }
      }
    } catch (error) {
      console.info('Standard audio play interrupted, switching to ambient synth mode.', error);
    }

    // If audio element failed or no src provided, fallback to lush web audio synth
    this.startSynth();
    return true;
  }

  public pause() {
    if (this.audioEl) {
      this.audioEl.pause();
    }
    this.stopSynth();
    this.isPlaying = false;
    this.notify();
  }

  public togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.audioEl) {
      this.audioEl.muted = this.isMuted;
    }
    if (this.isUsingSynthFallback && this.isMuted) {
      this.stopSynth();
    } else if (this.isUsingSynthFallback && !this.isMuted && this.isPlaying) {
      this.startSynth();
    }
    this.notify();
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.audioEl) {
      this.audioEl.volume = this.volume;
    }
  }

  public getStatus() {
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      isUsingFallback: this.isUsingSynthFallback,
      volume: this.volume
    };
  }

  /**
   * Romantic ambient chord progression synthesizer (Canon in D / Wedding Waltz chords)
   * Using Web Audio API gain envelopes and gentle oscillators.
   */
  private startSynth() {
    if (this.isMuted) return;
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;

      if (!this.audioCtx) {
        this.audioCtx = new AudioCtxClass();
      }

      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      this.isUsingSynthFallback = true;
      this.isPlaying = true;
      this.notify();

      if (this.synthIntervalId) {
        clearInterval(this.synthIntervalId);
      }

      // Romantic chord progression (D - A - Bm - F#m - G - D - G - A)
      const chords = [
        [293.66, 369.99, 440.00, 587.33], // D major
        [220.00, 277.18, 329.63, 440.00], // A major
        [246.94, 293.66, 369.99, 493.88], // B minor
        [185.00, 220.00, 277.18, 369.99], // F# minor
        [196.00, 246.94, 293.66, 392.00], // G major
        [220.00, 293.66, 369.99, 440.00], // D major / F#
        [196.00, 246.94, 293.66, 493.88], // G major
        [220.00, 277.18, 329.63, 554.37]  // A major
      ];

      let chordIndex = 0;
      let noteIndex = 0;

      const playNextNote = () => {
        if (!this.audioCtx || !this.isPlaying || this.isMuted) return;

        const currentChord = chords[chordIndex];
        const freq = currentChord[noteIndex % currentChord.length];

        this.playPluckNote(freq, 1.8);

        // Soft sub-bass on first beat of chord
        if (noteIndex === 0) {
          this.playPluckNote(currentChord[0] / 2, 2.5, 0.4);
        }

        noteIndex++;
        if (noteIndex >= 4) {
          noteIndex = 0;
          chordIndex = (chordIndex + 1) % chords.length;
        }
      };

      playNextNote();
      this.synthIntervalId = setInterval(playNextNote, 600);
    } catch (err) {
      console.warn('Web Audio synthesis not available:', err);
    }
  }

  private playPluckNote(freq: number, duration: number, volFactor = 1) {
    if (!this.audioCtx) return;
    try {
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      const filter = this.audioCtx.createBiquadFilter();

      // Warm sine + triangle blend
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(300, now + duration);

      const targetVol = this.volume * 0.12 * volFactor;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(targetVol, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.1);
    } catch (e) {
      // Ignored
    }
  }

  private stopSynth() {
    if (this.synthIntervalId) {
      clearInterval(this.synthIntervalId);
      this.synthIntervalId = null;
    }
    if (this.audioCtx && this.audioCtx.state === 'running') {
      try {
        this.audioCtx.suspend();
      } catch (e) {}
    }
    this.isUsingSynthFallback = false;
  }
}

export const audioManager = new WeddingAudioManager();
