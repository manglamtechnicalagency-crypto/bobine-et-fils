"use client";

import { Mail, MapPin } from "lucide-react";
import { CLOSING_BANNER, PALETTE, SKUS, TRADE_CONTACT } from "@/config/brand";
import { CurveDivider } from "@/components/layout/CurveDivider";
import { useStockistDrawer } from "@/components/layout/StockistDrawerProvider";
import { MaskingTapeStrip } from "@/components/ui/MaskingTapeStrip";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { TapeRollGraphic } from "@/components/ui/TapeRollGraphic";
import { TornStickerButton } from "@/components/ui/TornStickerButton";

const ROLL_TILTS = [
  "-rotate-3 -translate-y-1",
  "rotate-3 translate-y-1",
  "-rotate-2 -translate-y-0.5",
  "rotate-2 translate-y-1",
  "-rotate-3",
] as const;

export function ClosingBannerSection() {
  const { openDrawer } = useStockistDrawer();

  return (
    <section
      id={CLOSING_BANNER.id}
      className="relative overflow-x-clip paper-grain py-12 sm:py-16"
      style={{ backgroundColor: PALETTE.bgPink, color: PALETTE.inkKraft }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 md:gap-5">
          {/* Left Squircle Visual Collage Card — all 5 TapeRollGraphic rolls */}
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

              {/* 5 Colorful SKU Tape Rolls Editorial Collage (non-overlapping with title/caption) */}
              <div className="mt-7 mb-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                {SKUS.map((sku, index) => (
                  <div
                    key={sku.id}
                    className={`flex flex-col items-center ${
                      ROLL_TILTS[index] ?? ""
                    }`}
                  >
                    <TapeRollGraphic
                      sku={sku}
                      size="sm"
                      backdropTone={PALETTE.inkCream}
                      className="h-[72px] w-[72px] sm:h-20 sm:w-20"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Cream-to-Plum Curved Transition inside visual card */}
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

          {/* Center Seam Bridge: Vertical translucent MaskingTapeStrip on md:+ only */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
          >
            <MaskingTapeStrip
              orientation="vertical"
              rotationDeg={-2}
              className="h-36 w-9 [&>span]:h-full [&>span]:w-full"
            />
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
                className="mt-3 font-display uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.94] tracking-tight type-extruded"
                style={{ color: "#FFFFFF" }}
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
              <TornStickerButton
                size="lg"
                soundKind="peel"
                aria-haspopup="dialog"
                onClick={() => openDrawer("All")}
              >
                <MapPin
                  className="h-4 w-4"
                  aria-hidden="true"
                  focusable="false"
                />
                <span>{CLOSING_BANNER.ctaLabel}</span>
              </TornStickerButton>

              <TactileButton
                variant="yellow"
                size="md"
                soundKind="tap"
                aria-haspopup="dialog"
                onClick={() => openDrawer("All", { trade: true })}
              >
                <Mail
                  className="h-4 w-4"
                  aria-hidden="true"
                  focusable="false"
                />
                <span>{TRADE_CONTACT.ctaLabel}</span>
              </TactileButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
