"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Runs GSAP ScrollTrigger animations scoped to a section container with
 * automatic gsap.context() cleanup and MotionPreferencesProvider gating.
 */
export function useScrollChoreography(
  scopeRef: RefObject<HTMLElement | null>,
  setup: (ctx: gsap.Context, gsapInstance: typeof gsap) => void,
  deps: ReadonlyArray<unknown> = []
): void {
  const { reducedMotion, preferencesHydrated } = useMotionPreferences();

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || !preferencesHydrated) return;

    const osReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || osReduced) {
      return;
    }

    const ctx = gsap.context((self) => {
      setup(self, gsap);
    }, scope);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopeRef, reducedMotion, preferencesHydrated, ...deps]);
}
