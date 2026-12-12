"use client";

import Image from "next/image";
import { useRef } from "react";
import { Mail, MapPin } from "lucide-react";
import {
  CLOSING_BANNER,
  EDITORIAL_IMAGES,
  PALETTE,
  TRADE_CONTACT,
} from "@/config/brand";
import { useStockistDrawer } from "@/components/layout/StockistDrawerProvider";
import { useScrollChoreography } from "@/components/motion/useScrollChoreography";
import { TactileButton } from "@/components/ui/TactileButton";
import { MaskingTapeStrip } from "@/components/ui/TapedCard";

export function ClosingBannerSection() {
  const { openDrawer } = useStockistDrawer();
  const sectionRef = useRef<HTMLElement | null>(null);

  useScrollChoreography(sectionRef, (_ctx, gsap) => {
    const scope = sectionRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();
    const scrubRange = {
      trigger: scope,
      start: "top 92%",
      end: "center center",
      scrub: 0.6,
    };

    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        '[data-scroll="closing-left"]',
        { x: -18, rotation: -1.5 },
        { x: 0, rotation: 0, ease: "none", scrollTrigger: scrubRange }
      );
      gsap.fromTo(
        '[data-scroll="closing-right"]',
        { x: 18, rotation: 1.5 },
        { x: 0, rotation: 0, ease: "none", scrollTrigger: scrubRange }
      );
      gsap.fromTo(
        '[data-scroll="closing-bridge"]',
        { scale: 1.16, rotation: -7 },
        { scale: 1, rotation: 0, ease: "none", scrollTrigger: scrubRange }
      );
    });

    mm.add("(max-width: 767px)", () => {
      gsap.fromTo(
        '[data-scroll="closing-left"]',
        { y: 14 },
        { y: 0, ease: "none", scrollTrigger: scrubRange }
      );
      gsap.fromTo(
        '[data-scroll="closing-right"]',
        { y: 18 },
        { y: 0, ease: "none", scrollTrigger: scrubRange }
      );
    });
  });

  return (
    <section
      ref={sectionRef}
      id={CLOSING_BANNER.id}
      className="relative overflow-x-clip paper-grain py-12 sm:py-16"
      style={{ backgroundColor: PALETTE.bgPink, color: PALETTE.inkKraft }}
    >
      {/* Decorative pink-to-plum curved lower backdrop behind the two squircles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-1/2 z-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
          className="h-full w-full"
        >
          <path
            d="M0,72 Q720,0 1440,72 L1440,180 Q720,240 0,180 Z"
            fill={PALETTE.bgPlumDeep}
            fillOpacity="0.16"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 md:gap-5">
          {/* Left Squircle: Full-bleed Studio Portrait with clean bottom caption bar */}
          <div
            data-scroll="closing-left"
            style={{
              backgroundColor: PALETTE.bgPlum,
              color: PALETTE.inkCream,
            }}
            className="relative flex flex-col overflow-hidden rounded-[2rem] border-2 border-[#241612] shadow-[5px_6px_0_#241612] md:col-span-6"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={EDITORIAL_IMAGES.closingRainbowPortrait.src}
                alt={EDITORIAL_IMAGES.closingRainbowPortrait.alt}
                width={EDITORIAL_IMAGES.closingRainbowPortrait.width}
                height={EDITORIAL_IMAGES.closingRainbowPortrait.height}
                sizes="(max-width: 768px) 100vw, 560px"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div
              style={{
                backgroundColor: PALETTE.bgPlum,
                color: PALETTE.inkCream,
              }}
              className="border-t-2 border-[#241612] px-6 py-4 text-xs sm:text-sm font-bold tracking-wide"
            >
              {CLOSING_BANNER.visualCaption}
            </div>
          </div>

          {/* Mobile Center Seam Bridge */}
          <div
            aria-hidden="true"
            className="pointer-events-none flex md:hidden justify-center -my-3 z-30"
          >
            <MaskingTapeStrip
              orientation="horizontal"
              rotationDeg={-2}
              className="h-7 w-28 [&>span]:h-full [&>span]:w-full"
            />
          </div>

          {/* Desktop Center Seam Bridge: Vertical translucent MaskingTapeStrip */}
          <div
            aria-hidden="true"
            data-scroll="closing-bridge"
            className="pointer-events-none hidden md:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
          >
            <MaskingTapeStrip
              orientation="vertical"
              rotationDeg={-2}
              className="h-36 w-9 [&>span]:h-full [&>span]:w-full"
            />
          </div>

          {/* Right Squircle: Solid Royal Plum Conversion Card */}
          <div
            data-scroll="closing-right"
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
              <TactileButton
                variant="torn-sticker"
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
              </TactileButton>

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
