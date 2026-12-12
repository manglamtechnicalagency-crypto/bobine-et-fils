"use client";

import { Pause, Sparkles, Volume2, VolumeX } from "lucide-react";
import { MOTION_TOGGLE_LABELS } from "@/config/brand";
import { useMotionPreferences } from "./MotionPreferencesProvider";

export function MotionToggle() {
  const {
    reducedMotion,
    toggleReducedMotion,
    soundEnabled,
    toggleSound,
  } = useMotionPreferences();

  const motionActive = !reducedMotion;

  return (
    <div
      role="region"
      aria-label={MOTION_TOGGLE_LABELS.regionAria}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-1 rounded-full border-2 border-[#FFF7F0]/25 bg-[#241612] p-1 text-[#FFF7F0] shadow-lg"
    >
      <button
        type="button"
        onClick={toggleReducedMotion}
        aria-pressed={motionActive}
        aria-label={MOTION_TOGGLE_LABELS.motionAria}
        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-extrabold tracking-wide text-[#FFF7F0] transition-colors hover:bg-[#3B122B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131]"
      >
        {motionActive ? (
          <Sparkles className="h-3.5 w-3.5 text-[#F7D131]" aria-hidden="true" focusable="false" />
        ) : (
          <Pause className="h-3.5 w-3.5 text-[#F8C8DC]" aria-hidden="true" focusable="false" />
        )}
        <span>
          {motionActive
            ? MOTION_TOGGLE_LABELS.motionOn
            : MOTION_TOGGLE_LABELS.motionOff}
        </span>
      </button>

      <span
        aria-hidden="true"
        className="h-4 w-px bg-[#FFF7F0]/20"
      />

      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={soundEnabled}
        aria-label={MOTION_TOGGLE_LABELS.soundAria}
        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-extrabold tracking-wide text-[#FFF7F0] transition-colors hover:bg-[#3B122B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7D131]"
      >
        {soundEnabled ? (
          <Volume2 className="h-3.5 w-3.5 text-[#B8E92D]" aria-hidden="true" focusable="false" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-[#FFF7F0]/75" aria-hidden="true" focusable="false" />
        )}
        <span>
          {soundEnabled
            ? MOTION_TOGGLE_LABELS.soundOn
            : MOTION_TOGGLE_LABELS.soundOff}
        </span>
      </button>
    </div>
  );
}
