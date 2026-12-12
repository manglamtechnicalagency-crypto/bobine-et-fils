"use client";

import { BRAND, PALETTE } from "@/config/brand";
import type { HeroSectionProps } from "@/types/components";
import { CurveDivider } from "@/components/layout/CurveDivider";
import { useStockistDrawer } from "@/components/layout/StockistDrawerProvider";
import { TactileButton } from "@/components/ui/TactileButton";
import { HeroTapeFallback } from "@/components/ui/HeroTapeFallback";

export function HeroSection({ sectionRef, tapeSceneSlot }: HeroSectionProps) {
  const { openDrawer } = useStockistDrawer();

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip paper-grain"
      style={{ backgroundColor: PALETTE.bgPink, color: PALETTE.bgPlum }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-8 sm:px-6 sm:pt-12 sm:pb-10 lg:px-8 lg:pt-14 lg:pb-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Primary editorial headline & CTAs — always opacity: 1 in SSR HTML */}
          <div className="lg:col-span-7">
            <h1
              className="font-display uppercase tracking-tight leading-[0.94] text-[clamp(3rem,8.5vw,6.25rem)]"
              style={{ color: PALETTE.bgPlum }}
            >
              <span className="block">{BRAND.heroLine1}</span>{" "}
              <span className="block mt-1.5">{BRAND.heroLine2}</span>
            </h1>

            <p
              className="mt-5 max-w-xl font-body text-base sm:text-lg md:text-xl font-medium leading-[1.45]"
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

          {/* 3D / SVG Hero Tape Roll Slot — cleanly separated column */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-[360px] aspect-square mx-auto relative z-20">
              {tapeSceneSlot ?? <HeroTapeFallback />}
            </div>
          </div>
        </div>
      </div>

      <CurveDivider
        topColor={PALETTE.bgPink}
        bottomColor={PALETTE.bgPlum}
        variant="hill"
      />
    </section>
  );
}
