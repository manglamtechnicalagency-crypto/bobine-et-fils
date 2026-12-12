"use client";

import type { ComponentType } from "react";
import { DESK_COLLAGE, PALETTE } from "@/config/brand";
import type { DeskCollageSectionProps, TextUnfoldProps } from "@/types/components";
import { MaskingTapeStrip } from "@/components/ui/MaskingTapeStrip";
import { StickerBadge } from "@/components/ui/StickerBadge";

const DefaultReveal: ComponentType<TextUnfoldProps> = ({
  children,
  className,
}) => <div className={className}>{children}</div>;

export function DeskCollageSection({
  RevealWrapper = DefaultReveal,
  marqueeSlot,
}: DeskCollageSectionProps) {
  return (
    <section
      id={DESK_COLLAGE.id}
      className="relative overflow-x-clip paper-grain pb-16 sm:pb-24"
      style={{ backgroundColor: PALETTE.bgPlum, color: PALETTE.inkCream }}
    >
      {/* Top-center vertical translucent masking-tape continuation from the hero unspool */}
      <div
        aria-hidden="true"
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
        <div className="max-w-3xl">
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
        <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-12 lg:gap-8">
          {/* Column 1: Yellow Sticky Note (#F6DF34) + Torn White Workshop Receipt Peeking Underneath */}
          <div className="flex flex-col md:col-span-4">
            <div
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

          {/* Column 2: Corrugated Kraft Cardboard Box (#D4A373) with Top Flap Notch */}
          <div className="flex flex-col items-center md:col-span-5">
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
                  className="font-body text-base sm:text-lg font-medium leading-[1.45]"
                  style={{ color: PALETTE.inkKraft }}
                >
                  {DESK_COLLAGE.kraftBox.body}
                </p>
              </RevealWrapper>
            </div>
          </div>

          {/* Column 3: Tilted Botanical/Workshop Card (pinned -8deg) + Discovery Box */}
          <div className="flex flex-col gap-6 md:col-span-3">
            <article
              style={{
                backgroundColor: PALETTE.inkCream,
                color: PALETTE.inkKraft,
              }}
              className="relative rounded-2xl border-2 border-[#241612] px-5 pt-8 pb-5 shadow-[4px_5px_0_#241612] md:rotate-2"
            >
              <MaskingTapeStrip
                rotationDeg={-8}
                className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 h-6 w-20 [&>span]:h-full [&>span]:w-full"
              />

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

              <div
                aria-hidden="true"
                className="mt-3 flex items-center justify-center rounded-xl border-2 border-[#241612] bg-[#F3E7C9] p-3"
              >
                <svg
                  viewBox="0 0 160 110"
                  aria-hidden="true"
                  focusable="false"
                  className="h-24 w-full"
                >
                  {/* Botanical branch */}
                  <path
                    d="M 22 72 Q 72 52 136 32"
                    fill="none"
                    stroke={PALETTE.inkKraft}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {/* Leaves */}
                  <path
                    d="M 48 60 Q 42 32 70 36 Q 72 58 48 60 Z"
                    fill={PALETTE.accentLime}
                    stroke={PALETTE.inkKraft}
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 98 44 Q 106 18 128 24 Q 124 46 98 44 Z"
                    fill={PALETTE.accentLime}
                    stroke={PALETTE.inkKraft}
                    strokeWidth="2.5"
                  />
                  {/* Lemon */}
                  <ellipse
                    cx="82"
                    cy="64"
                    rx="28"
                    ry="20"
                    transform="rotate(-12 82 64)"
                    fill={PALETTE.accentYellow}
                    stroke={PALETTE.inkKraft}
                    strokeWidth="2.5"
                  />
                  <circle cx="74" cy="59" r="2" fill={PALETTE.inkKraft} />
                  <circle cx="84" cy="67" r="1.5" fill={PALETTE.inkKraft} />
                </svg>
              </div>

              <h3 className="mt-3 font-body text-sm font-extrabold uppercase tracking-wide text-[#24101E]">
                {DESK_COLLAGE.lemonCard.title}
              </h3>
              <p className="mt-1 font-body text-xs sm:text-sm leading-[1.45] text-[#24101E]">
                {DESK_COLLAGE.lemonCard.caption}
              </p>
            </article>

            {/* Striped pink/coral Discovery Box card */}
            <div
              style={{
                backgroundColor: PALETTE.inkCream,
                color: PALETTE.inkKraft,
              }}
              className="relative rounded-2xl border-2 border-[#241612] p-5 shadow-[4px_5px_0_#241612] md:-rotate-2"
            >
              <div
                aria-hidden="true"
                className="flex items-center justify-center rounded-xl border-2 border-[#241612] bg-[#F8C8DC] p-3"
              >
                <svg
                  viewBox="0 0 160 110"
                  aria-hidden="true"
                  focusable="false"
                  className="h-24 w-full"
                >
                  {/* Striped gift box body */}
                  <rect
                    x="36"
                    y="38"
                    width="88"
                    height="56"
                    rx="6"
                    fill={PALETTE.bgPink}
                    stroke={PALETTE.inkKraft}
                    strokeWidth="2.5"
                  />
                  {/* Coral vertical stripes */}
                  <rect
                    x="48"
                    y="38"
                    width="12"
                    height="56"
                    fill={PALETTE.accentCoral}
                  />
                  <rect
                    x="74"
                    y="38"
                    width="12"
                    height="56"
                    fill={PALETTE.accentCoral}
                  />
                  <rect
                    x="100"
                    y="38"
                    width="12"
                    height="56"
                    fill={PALETTE.accentCoral}
                  />
                  {/* Box outline over stripes */}
                  <rect
                    x="36"
                    y="38"
                    width="88"
                    height="56"
                    rx="6"
                    fill="none"
                    stroke={PALETTE.inkKraft}
                    strokeWidth="2.5"
                  />
                  {/* Lid */}
                  <rect
                    x="30"
                    y="28"
                    width="100"
                    height="15"
                    rx="4"
                    fill={PALETTE.accentYellow}
                    stroke={PALETTE.inkKraft}
                    strokeWidth="2.5"
                  />
                  {/* Tape bow */}
                  <path
                    d="M 80 28 C 64 10, 50 18, 62 28 Z"
                    fill={PALETTE.accentCyan}
                    stroke={PALETTE.inkKraft}
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 80 28 C 96 10, 110 18, 98 28 Z"
                    fill={PALETTE.accentCyan}
                    stroke={PALETTE.inkKraft}
                    strokeWidth="2.5"
                  />
                </svg>
              </div>
              <h3 className="mt-3 font-body text-sm font-extrabold uppercase tracking-wide text-[#24101E]">
                {DESK_COLLAGE.giftBox.title}
              </h3>
              <p className="mt-1 font-body text-xs sm:text-sm leading-[1.45] text-[#24101E]">
                {DESK_COLLAGE.giftBox.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
