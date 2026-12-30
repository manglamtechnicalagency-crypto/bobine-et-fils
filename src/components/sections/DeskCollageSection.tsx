"use client";

import { useRef, type ComponentType } from "react";
import { DESK_COLLAGE, PALETTE } from "@/config/brand";
import type { DeskCollageSectionProps, TextUnfoldProps } from "@/types/components";
import { useScrollChoreography } from "@/components/motion/useScrollChoreography";
import { MaskingTapeStrip } from "@/components/ui/TapedCard";
import {
  DeskCollageLeftColumn,
  DeskCollageRightColumn,
} from "@/components/sections/DeskCollageCards";

const DefaultReveal: ComponentType<TextUnfoldProps> = ({
  children,
  className,
}) => <div className={className}>{children}</div>;

export function DeskCollageSection({
  RevealWrapper = DefaultReveal,
  marqueeSlot,
}: DeskCollageSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useScrollChoreography(sectionRef, (_ctx, gsap) => {
    const scope = sectionRef.current;
    if (!scope) return;

    const scrubCfg = {
      trigger: scope,
      start: "top bottom",
      end: "bottom top",
      scrub: 0.6,
    };

    gsap.fromTo(
      '[data-scroll="desk-unspool"]',
      { scaleY: 0.78, transformOrigin: "top center" },
      { scaleY: 1.18, ease: "none", scrollTrigger: scrubCfg }
    );

    gsap.fromTo(
      '[data-scroll="desk-sticky"]',
      { y: 16, rotation: -3 },
      { y: -16, rotation: -0.5, ease: "none", scrollTrigger: scrubCfg }
    );

    gsap.fromTo(
      '[data-scroll="desk-receipt"]',
      { y: 24, rotation: 2.5 },
      { y: -10, rotation: 0.5, ease: "none", scrollTrigger: scrubCfg }
    );

    gsap.fromTo(
      '[data-scroll="desk-lemon"]',
      { y: 22 },
      { y: -14, ease: "none", scrollTrigger: scrubCfg }
    );

    gsap.fromTo(
      '[data-scroll="desk-kraft"]',
      { y: 14 },
      { y: -12, ease: "none", scrollTrigger: scrubCfg }
    );

    gsap.fromTo(
      '[data-scroll="desk-giftbox"]',
      { y: 24 },
      { y: -16, ease: "none", scrollTrigger: scrubCfg }
    );

    const headingEl = scope.querySelector('[data-scroll="desk-heading"]');
    if (headingEl && headingEl.getBoundingClientRect().top > window.innerHeight * 0.88) {
      gsap.from(headingEl, {
        y: 18,
        duration: 0.26,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: headingEl,
          start: "top 88%",
          once: true,
        },
      });
    }
  });

  return (
    <section
      ref={sectionRef}
      id={DESK_COLLAGE.id}
      className="relative overflow-x-clip paper-grain pb-16 sm:pb-24"
      style={{ backgroundColor: PALETTE.bgPlum, color: PALETTE.inkCream }}
    >
      <div
        aria-hidden="true"
        data-scroll="desk-unspool"
        className="pointer-events-none relative z-20 flex justify-center -mt-2"
      >
        <MaskingTapeStrip
          orientation="vertical"
          rotationDeg={1}
          className="h-20 w-8 [&>span]:h-full [&>span]:w-full"
        />
      </div>

      {marqueeSlot ? (
        <div className="relative z-10 -mt-3 pt-1 pb-6 sm:pb-10">
          {marqueeSlot}
        </div>
      ) : null}

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div data-scroll="desk-heading" className="max-w-3xl">
          <p
            className="font-body text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em]"
            style={{ color: PALETTE.accentYellow }}
          >
            {DESK_COLLAGE.eyebrow}
          </p>
          <h2
            className="mt-2 font-display uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-tight type-extruded"
            style={{ color: PALETTE.inkCream }}
          >
            {DESK_COLLAGE.heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-12 lg:gap-10">
          <DeskCollageLeftColumn />
          <DeskCollageRightColumn RevealWrapper={RevealWrapper} />
        </div>
      </div>
    </section>
  );
}
