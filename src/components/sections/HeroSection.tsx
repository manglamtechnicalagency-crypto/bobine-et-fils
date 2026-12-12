"use client";

import { useCallback, useRef } from "react";
import { BRAND, PALETTE } from "@/config/brand";
import type { HeroSectionProps } from "@/types/components";
import { CurveDivider } from "@/components/layout/CurveDivider";
import { useStockistDrawer } from "@/components/layout/StockistDrawerProvider";
import { useScrollChoreography } from "@/components/motion/useScrollChoreography";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { HeroTapeFallback } from "@/components/ui/HeroTapeFallback";

export function HeroSection({ sectionRef, tapeSceneSlot }: HeroSectionProps) {
  const { openDrawer } = useStockistDrawer();
  const localRef = useRef<HTMLElement | null>(null);

  const assignSectionRef = useCallback(
    (node: HTMLElement | null) => {
      localRef.current = node;
      if (sectionRef) {
        (sectionRef as { current: HTMLElement | null }).current = node;
      }
    },
    [sectionRef]
  );

  useScrollChoreography(localRef, (_ctx, gsap) => {
    const scope = localRef.current;
    if (!scope) return;
    gsap.to('[data-scroll="hero-copy"]', {
      y: -22,
      ease: "none",
      scrollTrigger: {
        trigger: scope,
        start: "top top",
        end: "bottom top",
        scrub: 0.5,
      },
    });
  });

  return (
    <section
      ref={assignSectionRef}
      className="relative overflow-x-clip paper-grain"
      style={{ backgroundColor: PALETTE.bgPink, color: PALETTE.bgPlum }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-6 sm:px-6 sm:pt-12 sm:pb-8 lg:px-8 lg:pt-14 lg:pb-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Primary editorial headline & CTAs — always opacity: 1 in SSR HTML */}
          <div data-scroll="hero-copy" className="lg:col-span-7 lg:pb-12">
            <h1
              className="font-display uppercase tracking-tight leading-[0.94] text-[clamp(2.85rem,7.8vw,6rem)]"
              style={{ color: PALETTE.bgPlum }}
            >
              <span className="inline-flex flex-wrap items-center gap-x-2.5 sm:gap-x-3.5 gap-y-2 -rotate-[1.8deg] origin-left">
                <span>{BRAND.heroLine1Prefix}</span>{" "}
                <StickerBadge variant="logo" size="md" decorative />{" "}
                <span>
                  {BRAND.heroBadgeText} {BRAND.heroLine1Suffix}
                </span>
              </span>{" "}
              <span className="block mt-2.5 sm:mt-3.5 type-extruded rotate-[1.2deg] origin-left">
                {BRAND.heroLine2}
              </span>
            </h1>

            <p
              className="mt-6 max-w-xl font-body text-base sm:text-lg md:text-xl font-medium leading-[1.45]"
              style={{ color: PALETTE.inkKraft }}
            >
              {BRAND.valueProp}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <TactileButton
                href={BRAND.primaryCta.href}
                variant="yellow"
                size="lg"
                soundKind="tap"
              >
                {BRAND.primaryCta.label}
              </TactileButton>

              <TactileButton
                variant="cream"
                size="md"
                soundKind="tap"
                aria-haspopup="dialog"
                onClick={() => openDrawer("All")}
              >
                {BRAND.secondaryCta.label}
              </TactileButton>
            </div>
          </div>

          {/* 3D / SVG Hero Tape Roll Slot — sits cleanly above the pink-to-plum curve */}
          <div className="lg:col-span-5 flex items-center justify-center relative z-20 lg:-mb-12">
            <div className="w-full max-w-[340px] sm:max-w-[360px] aspect-square mx-auto relative">
              {tapeSceneSlot ?? <HeroTapeFallback />}
            </div>
          </div>
        </div>
      </div>

      <CurveDivider
        topColor={PALETTE.bgPink}
        bottomColor={PALETTE.bgPlum}
        variant="hill"
        className="relative z-0"
      />
    </section>
  );
}
