import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  useCallback,
} from 'react';

const MUSIC_PREF_KEY = 'birthday_music_enabled';
const SFX_PREF_KEY = 'birthday_sfx_enabled';

const AudioContextState = createContext(null);

// Gentle music-box melody frequencies (Happy Birthday + dreamy arpeggio in F major)
const MELODY_NOTES = [
  { freq: 349.23, dur: 0.38 }, // F4
  { freq: 349.23, dur: 0.32 }, // F4
  { freq: 392.0, dur: 0.65 },  // G4
  { freq: 349.23, dur: 0.65 }, // F4
  { freq: 466.16, dur: 0.65 }, // Bb4
  { freq: 440.0, dur: 1.1 },   // A4

  { freq: 349.23, dur: 0.38 }, // F4
  { freq: 349.23, dur: 0.32 }, // F4
  { freq: 392.0, dur: 0.65 },  // G4
  { freq: 349.23, dur: 0.65 }, // F4
  { freq: 523.25, dur: 0.65 }, // C5
  { freq: 466.16, dur: 1.1 },  // Bb4

  { freq: 349.23, dur: 0.38 }, // F4
  { freq: 349.23, dur: 0.32 }, // F4
  { freq: 698.46, dur: 0.65 }, // F5
  { freq: 587.33, dur: 0.65 }, // D5
  { freq: 466.16, dur: 0.65 }, // Bb4
  { freq: 440.0, dur: 0.65 },  // A4
  { freq: 392.0, dur: 1.0 },   // G4

  { freq: 622.25, dur: 0.38 }, // Eb5
  { freq: 622.25, dur: 0.32 }, // Eb5
  { freq: 587.33, dur: 0.65 }, // D5
  { freq: 466.16, dur: 0.65 }, // Bb4
  { freq: 523.25, dur: 0.65 }, // C5
  { freq: 466.16, dur: 1.3 },  // Bb4
];

export function AudioProvider({ children }) {
  const [musicWanted, setMusicWanted] = useState(() => {
    try {
      return localStorage.getItem(MUSIC_PREF_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [sfxEnabled, setSfxEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem(SFX_PREF_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const [isPlaying, setIsPlaying] = useState(false);

  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const noteIdxRef = useRef(0);
  const isPlayingRef = useRef(false);

  const getAudioCtx = useCallback(() => {
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctxRef.current = new AudioCtx();
      }
    }
    if (ctxRef.current && ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const playMusicBoxNote = useCallback((freq, duration) => {
    const ctx = ctxRef.current;
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(freq * 2, now);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.012, now);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.8);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 1.25);

    osc.connect(gain);
    subOsc.connect(subGain);
    subGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + duration * 1.3);
    subOsc.stop(now + duration * 1.3);
  }, []);

  const scheduleNextRef = useRef(null);

  const scheduleNextNote = useCallback(() => {
    if (!isPlayingRef.current) return;
    const note = MELODY_NOTES[noteIdxRef.current % MELODY_NOTES.length];
    playMusicBoxNote(note.freq, note.dur);
    noteIdxRef.current = (noteIdxRef.current + 1) % MELODY_NOTES.length;

    timerRef.current = window.setTimeout(() => {
      scheduleNextRef.current?.();
    }, note.dur * 1000);
  }, [playMusicBoxNote]);

  useEffect(() => {
    scheduleNextRef.current = scheduleNextNote;
  }, [scheduleNextNote]);

  const startMusic = useCallback(() => {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (isPlayingRef.current) return;

    isPlayingRef.current = true;
    setIsPlaying(true);
    setMusicWanted(true);
    try {
      localStorage.setItem(MUSIC_PREF_KEY, 'true');
    } catch {}
    scheduleNextNote();
  }, [getAudioCtx, scheduleNextNote]);

  const stopMusic = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    setMusicWanted(false);
    try {
      localStorage.setItem(MUSIC_PREF_KEY, 'false');
    } catch {}
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const toggleMusic = useCallback(() => {
    if (isPlayingRef.current) {
      stopMusic();
    } else {
      startMusic();
    }
  }, [startMusic, stopMusic]);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SFX_PREF_KEY, String(next));
      } catch {}
      return next;
    });
  }, []);

  // If user previously enabled music, resume on first explicit user click anywhere
  useEffect(() => {
    if (!musicWanted || isPlaying) return;
    const resumeOnFirstGesture = () => {
      if (musicWanted && !isPlayingRef.current) {
        startMusic();
      }
      window.removeEventListener('pointerdown', resumeOnFirstGesture);
    };
    window.addEventListener('pointerdown', resumeOnFirstGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', resumeOnFirstGesture);
    };
  }, [musicWanted, isPlaying, startMusic]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Subtle interaction sound effects
  const playTone = useCallback(
    (freqs, stepMs = 80, volume = 0.045, type = 'sine') => {
      if (!sfxEnabled) return;
      const ctx = getAudioCtx();
      if (!ctx) return;

      freqs.forEach((f, idx) => {
        const start = ctx.currentTime + (idx * stepMs) / 1000;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(f, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(volume, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.3);
      });
    },
    [sfxEnabled, getAudioCtx]
  );

  const playPop = useCallback(() => {
    playTone([523.25, 659.25], 45, 0.035, 'sine');
  }, [playTone]);

  const playGiftOpen = useCallback(() => {
    playTone([392.0, 523.25, 659.25, 783.99, 1046.5], 70, 0.05, 'triangle');
  }, [playTone]);

  const playEnvelope = useCallback(() => {
    playTone([440.0, 554.37, 659.25], 85, 0.04, 'sine');
  }, [playTone]);

  const playCelebration = useCallback(() => {
    playTone([523.25, 659.25, 783.99, 1046.5, 1318.5], 75, 0.055, 'triangle');
  }, [playTone]);

  return (
    <AudioContextState.Provider
      value={{
        isPlaying,
        musicWanted,
        sfxEnabled,
        toggleMusic,
        toggleSfx,
        playPop,
        playGiftOpen,
        playEnvelope,
        playCelebration,
      }}
    >
      {children}
    </AudioContextState.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioContextState);
  if (!ctx) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return ctx;
}

