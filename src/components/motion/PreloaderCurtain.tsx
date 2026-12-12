"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BRAND, PALETTE, PRELOADER_BANDS } from "@/config/brand";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import type { PreloaderCurtainProps } from "@/types/components";

const SEEN_INTRO_KEY = "seen_intro";

export function PreloaderCurtain({ onComplete }: PreloaderCurtainProps) {
  const { reducedMotion, preferencesHydrated } = useMotionPreferences();
  const [visible, setVisible] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const stickerRef = useRef<HTMLDivElement | null>(null);
  const bandsRef = useRef<Array<HTMLDivElement | null>>([]);
  const completedRef = useRef(false);
  const startedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!preferencesHydrated || completedRef.current) return;

    const osReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SEEN_INTRO_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (reducedMotion || osReduced || alreadySeen) {
      completedRef.current = true;
      startedRef.current = false;
      setVisible(false);
      onCompleteRef.current?.();
      return;
    }

    setVisible(true);
  }, [preferencesHydrated, reducedMotion]);

  useEffect(() => {
    if (!visible || completedRef.current) return;
    if (reducedMotion) {
      completedRef.current = true;
      setVisible(false);
      onCompleteRef.current?.();
      return;
    }
    if (startedRef.current) return;

    const container = containerRef.current;
    const bandEls = bandsRef.current.filter(
      (el): el is HTMLDivElement => el !== null
    );
    if (!container || bandEls.length === 0) return;

    startedRef.current = true;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: () => {
          completedRef.current = true;
          try {
            window.sessionStorage.setItem(SEEN_INTRO_KEY, "1");
          } catch {
            // Ignore storage errors in restricted browsing modes
          }
          setVisible(false);
          onCompleteRef.current?.();
        },
      });

      if (stickerRef.current) {
        tl.to(
          stickerRef.current,
          {
            y: -48,
            scale: 0.9,
            opacity: 0,
            duration: 0.16,
            ease: "power2.in",
          },
          0
        );
      }

      tl.to(
        bandEls,
        {
          yPercent: -115,
          duration: 0.22,
          stagger: 0.015,
          ease: "power3.inOut",
        },
        0.02
      );
    }, container);

    return () => {
      ctx.revert();
      if (!completedRef.current) {
        startedRef.current = false;
      }
    };
  }, [visible, reducedMotion]);

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="preloader-curtain"
      className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
    >
      {PRELOADER_BANDS.map((color, index) => {
        const reversedIndex = PRELOADER_BANDS.length - 1 - index;
        const archOffset = reversedIndex * 4;
        return (
          <div
            key={`${color}-${index}`}
            ref={(el) => {
              bandsRef.current[index] = el;
            }}
            style={{
              zIndex: index + 1,
              transform: `translateY(${archOffset}px)`,
            }}
            className="absolute inset-x-0 -top-[12vh] h-[124vh] will-change-transform"
          >
            <svg
              viewBox="0 0 1440 1000"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
              className="block h-full w-full"
            >
              <path
                d="M0,0 L1440,0 L1440,910 Q720,1010 0,910 Z"
                fill={color}
              />
            </svg>
          </div>
        );
      })}

      <div
        ref={stickerRef}
        style={{ zIndex: PRELOADER_BANDS.length + 2 }}
        className="absolute inset-0 flex items-center justify-center p-6"
      >
        <div
          style={{
            backgroundColor: PALETTE.accentYellow,
            color: PALETTE.inkKraft,
          }}
          className="relative -rotate-3 rounded-2xl border-2 border-[#241612] px-6 py-3 shadow-[4px_5px_0_#241612]"
        >
          <span
            aria-hidden="true"
            className="absolute -top-2.5 left-6 h-4 w-12 -rotate-6 border border-[#241612]/20 bg-[#F3E7C9]/85"
          />
          <span className="font-display text-3xl sm:text-4xl tracking-wider uppercase">
            {BRAND.name}
          </span>
        </div>
      </div>
    </div>
  );
}
