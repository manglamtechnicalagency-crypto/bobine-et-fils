"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { TactileSoundKind } from "@/types/brand";

const REDUCED_MOTION_STORAGE_KEY = "bf_reduced_motion";

export interface MotionPreferencesContextValue {
  reducedMotion: boolean;
  osReducedMotion: boolean;
  userReducedMotion: boolean | null;
  preferencesHydrated: boolean;
  toggleReducedMotion: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  playTactileSound: (kind: TactileSoundKind) => void;
}

const MotionPreferencesContext = createContext<MotionPreferencesContextValue | null>(
  null
);

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === "undefined") return null;
  const win = window as Window & { webkitAudioContext?: typeof AudioContext };
  return window.AudioContext ?? win.webkitAudioContext ?? null;
}

function synthesizeTactileSound(ctx: AudioContext, kind: TactileSoundKind): void {
  const now = ctx.currentTime;

  if (kind === "peel") {
    const duration = 0.065;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(2600, now + duration);
    filter.Q.setValueAtTime(1.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    source.start(now);
    source.stop(now + duration);
    return;
  }

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  if (kind === "snap") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(460, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.035);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
    return;
  }

  if (kind === "pop") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.045);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.052);
    return;
  }

  // Default "tap"
  osc.type = "triangle";
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(95, now + 0.028);
  gain.gain.setValueAtTime(0.05, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.032);
}

export function MotionPreferencesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [osReducedMotion, setOsReducedMotion] = useState(false);
  const [userReducedMotion, setUserReducedMotion] = useState<boolean | null>(null);
  const [preferencesHydrated, setPreferencesHydrated] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setOsReducedMotion(mediaQuery.matches);

    try {
      const stored = window.localStorage.getItem(REDUCED_MOTION_STORAGE_KEY);
      if (stored === "true") {
        setUserReducedMotion(true);
      } else if (stored === "false") {
        setUserReducedMotion(false);
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }

    setPreferencesHydrated(true);

    const handleMediaChange = (event: MediaQueryListEvent) => {
      setOsReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, []);

  const reducedMotion = userReducedMotion ?? osReducedMotion;

  useEffect(() => {
    if (!preferencesHydrated) return;
    document.documentElement.dataset.reducedMotion = String(reducedMotion);
  }, [preferencesHydrated, reducedMotion]);

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        void audioContextRef.current.close().catch(() => {});
        audioContextRef.current = null;
      }
    };
  }, []);

  const ensureAudioContext = useCallback((): AudioContext | null => {
    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      if (audioContextRef.current.state === "suspended") {
        void audioContextRef.current.resume().catch(() => {});
      }
      return audioContextRef.current;
    }

    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    audioContextRef.current = ctx;
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }
    return ctx;
  }, []);

  const playTactileSound = useCallback(
    (kind: TactileSoundKind) => {
      if (!soundEnabled) return;
      const ctx = ensureAudioContext();
      if (!ctx) return;
      try {
        synthesizeTactileSound(ctx, kind);
      } catch {
        // Ignore audio scheduling errors when blocked by autoplay policy
      }
    },
    [ensureAudioContext, soundEnabled]
  );

  const toggleReducedMotion = useCallback(() => {
    setUserReducedMotion((prev) => {
      const current = prev ?? osReducedMotion;
      const next = !current;
      try {
        window.localStorage.setItem(REDUCED_MOTION_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
    if (soundEnabled) {
      const ctx = ensureAudioContext();
      if (ctx) {
        try {
          synthesizeTactileSound(ctx, "snap");
        } catch {
          // Ignore
        }
      }
    }
  }, [ensureAudioContext, osReducedMotion, soundEnabled]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        const ctx = ensureAudioContext();
        if (ctx) {
          try {
            synthesizeTactileSound(ctx, "tap");
          } catch {
            // Ignore
          }
        }
      }
      return next;
    });
  }, [ensureAudioContext]);

  const value = useMemo<MotionPreferencesContextValue>(
    () => ({
      reducedMotion,
      osReducedMotion,
      userReducedMotion,
      preferencesHydrated,
      toggleReducedMotion,
      soundEnabled,
      toggleSound,
      playTactileSound,
    }),
    [
      reducedMotion,
      osReducedMotion,
      userReducedMotion,
      preferencesHydrated,
      toggleReducedMotion,
      soundEnabled,
      toggleSound,
      playTactileSound,
    ]
  );

  return (
    <MotionPreferencesContext.Provider value={value}>
      {children}
    </MotionPreferencesContext.Provider>
  );
}

export function useMotionPreferences(): MotionPreferencesContextValue {
  const context = useContext(MotionPreferencesContext);
  if (!context) {
    throw new Error(
      "useMotionPreferences must be used within a MotionPreferencesProvider"
    );
  }
  return context;
}
