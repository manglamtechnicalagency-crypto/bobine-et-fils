"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { CLOSING_BANNER, PALETTE, SKUS } from "@/config/brand";
import { CurveDivider } from "@/components/layout/CurveDivider";
import { SkuRollGraphic } from "@/components/ui/SkuRollGraphic";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { TapedCard } from "@/components/ui/TapedCard";
import { TactileButton } from "@/components/ui/TactileButton";

export function ClosingBannerSection() {
  const [stockistsOpen, setStockistsOpen] = useState(false);

  return (
    <section
      id={CLOSING_BANNER.id}
      className="relative overflow-x-clip paper-grain py-12 sm:py-16"
      style={{ backgroundColor: PALETTE.bgPink, color: PALETTE.inkKraft }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 md:gap-5">
          {/* Left Squircle Visual Collage Card */}
          <div
            style={{
              backgroundColor: PALETTE.inkCream,
              color: PALETTE.inkKraft,
            }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-[#241612] shadow-[5px_6px_0_#241612] md:col-span-6"
          >
            <div className="p-6 sm:p-8">
              <StickerBadge
                bgColor={PALETTE.accentLime}
                textColor={PALETTE.inkKraft}
                tiltDeg={-2}
                showTapeCorners={false}
                className="text-xs uppercase tracking-wider"
              >
                {CLOSING_BANNER.visualBadge}
              </StickerBadge>

              <h3
                className="mt-4 font-display uppercase text-3xl sm:text-4xl leading-none tracking-tight"
                style={{ color: PALETTE.bgPlum }}
              >
                {CLOSING_BANNER.visualTitle}
              </h3>

              {/* 4 Colorful SKU Tape Rolls Collage */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 place-items-center">
                {SKUS.map((sku, index) => (
                  <div
                    key={sku.id}
                    className={`flex flex-col items-center ${
                      index % 2 === 0 ? "-rotate-3" : "rotate-3"
                    }`}
                  >
                    <SkuRollGraphic
                      sku={sku}
                      size={92}
                      className="h-20 w-20 sm:h-24 sm:w-24"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Pink-to-Plum Curved Transition inside visual card */}
            <div>
              <CurveDivider
                topColor={PALETTE.inkCream}
                bottomColor={PALETTE.bgPlum}
                variant="wave"
              />
              <div
                style={{
                  backgroundColor: PALETTE.bgPlum,
                  color: PALETTE.inkCream,
                }}
                className="px-6 py-4 text-xs sm:text-sm font-bold tracking-wide"
              >
                {CLOSING_BANNER.visualCaption}
              </div>
            </div>
          </div>

          {/* Vertical Translucent Masking-Tape Bridge across Center Seam (>= 768px only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
          >
            <div className="tape-strip-translucent h-36 w-12 -rotate-2 rounded-[3px] flex flex-col items-center justify-around py-3">
              <span className="h-1 w-6 rounded-full bg-[#241612]/20" />
              <span className="h-1 w-6 rounded-full bg-[#241612]/20" />
              <span className="h-1 w-6 rounded-full bg-[#241612]/20" />
            </div>
          </div>

          {/* Right Squircle Solid Plum Conversion Card */}
          <div
            style={{
              backgroundColor: PALETTE.bgPlum,
              color: PALETTE.inkCream,
            }}
            className="relative flex flex-col justify-between rounded-[2rem] border-2 border-[#241612] p-6 sm:p-8 lg:p-10 shadow-[5px_6px_0_#241612] md:col-span-6"
          >
            <div>
              <p
                className="font-body text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em]"
                style={{ color: PALETTE.accentYellow }}
              >
                {CLOSING_BANNER.eyebrow}
              </p>
              <h2
                className="mt-3 font-display uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.94] tracking-tight"
                style={{ color: PALETTE.inkCream }}
              >
                {CLOSING_BANNER.headline}
              </h2>
              <p
                className="mt-4 max-w-lg font-body text-base sm:text-lg leading-[1.45]"
                style={{ color: PALETTE.inkCream }}
              >
                {CLOSING_BANNER.copy}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <TactileButton
                variant="yellow"
                size="lg"
                soundKind="peel"
                aria-expanded={stockistsOpen}
                aria-controls="retailers-list"
                onClick={() => setStockistsOpen((prev) => !prev)}
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>
                  {stockistsOpen
                    ? CLOSING_BANNER.ctaCloseLabel
                    : CLOSING_BANNER.ctaLabel}
                </span>
              </TactileButton>
            </div>
          </div>
        </div>

        {/* Accessible Inline Stockist Directory */}
        {stockistsOpen ? (
          <div
            id="retailers-list"
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CLOSING_BANNER.stockists.map((stockist, index) => (
              <TapedCard
                key={stockist.id}
                tiltDeg={index % 2 === 0 ? -1 : 1}
                tapePosition="top"
              >
                <StickerBadge
                  bgColor={PALETTE.accentYellow}
                  textColor={PALETTE.inkKraft}
                  tiltDeg={0}
                  showTapeCorners={false}
                  className="text-[11px]"
                >
                  {stockist.city}
                </StickerBadge>
                <h3 className="mt-3 font-body text-base font-extrabold text-[#241612]">
                  {stockist.name}
                </h3>
                <p className="mt-1 font-body text-xs sm:text-sm font-medium leading-[1.45] text-[#241612]">
                  {stockist.address}
                </p>
                <p className="mt-2 border-t border-[#241612]/20 pt-2 font-body text-xs font-bold text-[#3B122B]">
                  {stockist.specialty}
                </p>
              </TapedCard>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
