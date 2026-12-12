"use client";

import Image from "next/image";
import { useRef, type ComponentType } from "react";
import { DESK_COLLAGE, EDITORIAL_IMAGES, PALETTE } from "@/config/brand";
import type { DeskCollageSectionProps, TextUnfoldProps } from "@/types/components";
import { useScrollChoreography } from "@/components/motion/useScrollChoreography";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { MaskingTapeStrip, TapedCard } from "@/components/ui/TapedCard";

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
      {/* Top-center vertical translucent masking-tape continuation from the hero unspool */}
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

      {/* Wavy marquee ribbon mounted at top transition */}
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

        {/* Non-overlapping tactile flat-lay collage grid */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-12 lg:gap-10">
          {/* Left column: Sticky Note (#F6DF34) + Torn Workshop Receipt + Lemon Print TapedCard */}
          <div className="flex flex-col gap-7 md:col-span-5">
            <div className="flex flex-col">
              <div
                data-scroll="desk-sticky"
                style={{
                  backgroundColor: PALETTE.stickyYellow,
                  color: PALETTE.inkKraft,
                  boxShadow:
                    "4px 6px 0 #241612, 10px 14px 22px rgba(24, 6, 18, 0.36)",
                }}
                className="relative z-10 rounded-xl border-2 border-[#241612] px-5 pt-8 pb-7 md:-rotate-2"
              >
                <MaskingTapeStrip
                  rotationDeg={-4}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 h-6 w-24 [&>span]:h-full [&>span]:w-full"
                />

                {/* Subtle bottom-right lifted corner shadow accent */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 h-5 w-5 rounded-tl-md border-t border-l border-[#241612]/20 bg-gradient-to-br from-[#F6DF34] to-[#E3C620]"
                />

                <h3 className="font-display text-2xl uppercase tracking-wide text-[#24101E]">
                  {DESK_COLLAGE.stickyNote.title}
                </h3>
                <ul className="mt-3 space-y-2.5 font-body text-sm sm:text-base font-semibold leading-[1.45] text-[#24101E]">
                  {DESK_COLLAGE.stickyNote.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-2 border-[#241612] bg-[#FFF7F0] text-[10px] font-extrabold text-[#24101E]"
                      >
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Torn white workshop receipt peeking underneath */}
              <div
                data-scroll="desk-receipt"
                style={{ filter: "drop-shadow(3px 4px 0 #241612)" }}
                className="relative z-0 -mt-3 md:rotate-1"
              >
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    color: PALETTE.inkKraft,
                  }}
                  className="tape-sticker-serrated-bottom rounded-t-xl border-2 border-b-0 border-[#241612] px-5 pt-7 pb-7"
                >
                  <div className="border-b-2 border-dashed border-[#241612]/30 pb-2 text-xs font-extrabold uppercase tracking-wider text-[#24101E]">
                    {DESK_COLLAGE.receipt.header}
                  </div>
                  <ul className="mt-3 space-y-2 font-mono text-xs sm:text-sm font-bold text-[#24101E]">
                    {DESK_COLLAGE.receipt.lines.map((line) => (
                      <li
                        key={line.label}
                        className="flex items-center justify-between gap-2"
                      >
                        <span>
                          {line.label}{" "}
                          <span className="text-[#4A0F3D]">· {line.spec}</span>
                        </span>
                        <span className="shrink-0 rounded border border-[#241612]/30 bg-[#F3E7C9] px-1.5 py-0.5 text-[#24101E]">
                          {line.qty}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 border-t-2 border-dashed border-[#241612]/30 pt-2.5 text-center text-xs font-extrabold tracking-widest text-[#4A0F3D]">
                    {DESK_COLLAGE.receipt.footer}
                  </div>
                </div>
              </div>
            </div>

            {/* Pinned editorial Lemon Print card */}
            <div data-scroll="desk-lemon">
              <TapedCard
                tiltDeg={-2}
                tapePosition="top"
                className="mx-auto w-full max-w-sm md:mx-0"
              >
              <div className="flex items-center justify-between gap-2">
                <StickerBadge
                  bgColor={PALETTE.accentLime}
                  textColor={PALETTE.inkKraft}
                  tiltDeg={-2}
                  showTapeCorners={false}
                  className="text-[11px]"
                >
                  {DESK_COLLAGE.lemonCard.badge}
                </StickerBadge>
              </div>

              <div className="mt-3 overflow-hidden rounded-xl border-2 border-[#241612] bg-[#F3E7C9]">
                <Image
                  src={EDITORIAL_IMAGES.deskLemonPrint.src}
                  alt={EDITORIAL_IMAGES.deskLemonPrint.alt}
                  width={EDITORIAL_IMAGES.deskLemonPrint.width}
                  height={EDITORIAL_IMAGES.deskLemonPrint.height}
                  sizes="(max-width: 768px) 100vw, 384px"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              <h3 className="mt-3 font-body text-sm font-extrabold uppercase tracking-wide text-[#24101E]">
                {DESK_COLLAGE.lemonCard.title}
              </h3>
              <p className="mt-1 font-body text-xs sm:text-sm leading-[1.45] text-[#24101E]">
                {DESK_COLLAGE.lemonCard.caption}
              </p>
            </TapedCard>
            </div>
          </div>

          {/* Right/Center columns: Corrugated Kraft Cardboard Box (#D4A373) + Striped Giftbox TapedCard */}
          <div className="flex flex-col items-center gap-8 md:col-span-7">
            <div data-scroll="desk-kraft" className="flex w-full flex-col items-center">
              <div className="relative z-20 -mb-5">
                <MaskingTapeStrip
                  orientation="vertical"
                  rotationDeg={1}
                  className="h-14 w-9 [&>span]:h-full [&>span]:w-full"
                />
              </div>

              <div
                style={{
                  backgroundColor: PALETTE.bgKraft,
                  color: PALETTE.inkKraft,
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(36, 16, 30, 0.045) 0px, rgba(36, 16, 30, 0.045) 2px, transparent 2px, transparent 12px)",
                }}
                className="relative w-full rounded-2xl border-2 border-[#241612] px-6 pt-8 pb-7 sm:px-8 sm:pt-9 sm:pb-8 shadow-[5px_6px_0_#241612]"
              >
                {/* Subtle corrugated cardboard top flap notch */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-1/2 h-3.5 w-16 -translate-x-1/2 rounded-b-xl border-x-2 border-b-2 border-[#241612] bg-[#681856]"
                />

                {/* Kraft box flap seam */}
                <div
                  aria-hidden="true"
                  className="mb-4 flex items-center justify-between border-b-2 border-[#241612]/25 pb-3"
                >
                  <span className="inline-block rounded-md border-2 border-[#241612] bg-[#F3E7C9] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#24101E]">
                    {DESK_COLLAGE.kraftBox.label}
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#24101E]">
                    {DESK_COLLAGE.kraftBox.specStamp}
                  </span>
                </div>

                <RevealWrapper delay={0.08}>
                  <p
                    className="font-body text-base sm:text-lg font-medium leading-[1.5]"
                    style={{ color: PALETTE.inkKraft }}
                  >
                    {DESK_COLLAGE.kraftBox.body}
                  </p>
                </RevealWrapper>
              </div>
            </div>

            {/* Tilted pinned Discovery Giftbox photo card */}
            <div data-scroll="desk-giftbox" className="w-full max-w-md md:self-end">
              <TapedCard
                tiltDeg={2}
                tapePosition="corners"
                className="w-full"
              >
              <div className="overflow-hidden rounded-xl border-2 border-[#241612] bg-[#F8C8DC]">
                <Image
                  src={EDITORIAL_IMAGES.deskStripedGiftbox.src}
                  alt={EDITORIAL_IMAGES.deskStripedGiftbox.alt}
                  width={EDITORIAL_IMAGES.deskStripedGiftbox.width}
                  height={EDITORIAL_IMAGES.deskStripedGiftbox.height}
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="aspect-square w-full object-cover"
                />
              </div>

              <h3 className="mt-3 font-body text-sm font-extrabold uppercase tracking-wide text-[#24101E]">
                {DESK_COLLAGE.giftBox.title}
              </h3>
              <p className="mt-1 font-body text-xs sm:text-sm leading-[1.45] text-[#24101E]">
                {DESK_COLLAGE.giftBox.caption}
              </p>
            </TapedCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
