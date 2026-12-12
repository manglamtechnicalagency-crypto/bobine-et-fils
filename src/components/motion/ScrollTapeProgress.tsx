"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PALETTE } from "@/config/brand";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Tactile masking-tape scroll progress strip pinned under the viewport top.
 * Purely decorative (aria-hidden) and halted immediately under reduced motion.
 */
export function ScrollTapeProgress() {
  const { reducedMotion, preferencesHydrated } = useMotionPreferences();
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || !preferencesHydrated) return;

    const osReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || osReduced) {
      bar.style.transform = "scaleX(0)";
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        }
      );
    }, bar);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, preferencesHydrated]);

  if (!preferencesHydrated || reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 overflow-hidden"
    >
      <div
        ref={barRef}
        style={{
          backgroundColor: PALETTE.accentYellow,
          boxShadow: "0 1px 0 rgba(36, 16, 30, 0.25)",
          transformOrigin: "left center",
          transform: "scaleX(0)",
        }}
        className="h-full w-full will-change-transform"
      />
    </div>
  );
}
