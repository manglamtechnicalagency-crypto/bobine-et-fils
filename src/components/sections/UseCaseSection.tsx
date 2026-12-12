"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PALETTE, SKUS, USE_CASES } from "@/config/brand";
import type { UseCaseId } from "@/types/brand";
import type { UseCaseSectionProps } from "@/types/components";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { SkuRollGraphic } from "@/components/ui/SkuRollGraphic";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { TapedCard } from "@/components/ui/TapedCard";
import { TactileButton } from "@/components/ui/TactileButton";

export function UseCaseSection({ onSelectSku }: UseCaseSectionProps) {
  const [activeId, setActiveId] = useState<UseCaseId>(USE_CASES.items[0].id);
  const { reducedMotion, playTactileSound } = useMotionPreferences();

  return (
    <section
      id={USE_CASES.id}
      className="relative overflow-x-clip paper-grain py-14 sm:py-20"
      style={{ backgroundColor: PALETTE.bgPink, color: PALETTE.bgPlum }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p
            className="font-body text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em]"
            style={{ color: PALETTE.bgPlum }}
          >
            {USE_CASES.eyebrow}
          </p>
          <h2
            className="mt-2 font-display uppercase text-4xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-tight"
            style={{ color: PALETTE.bgPlum }}
          >
            {USE_CASES.heading}
          </h2>
          <p
            className="mt-4 max-w-2xl font-body text-base sm:text-lg font-medium leading-[1.45]"
            style={{ color: PALETTE.inkKraft }}
          >
            {USE_CASES.subheading}
          </p>
        </div>

        {/* Interactive 3-Panel Bento / Accordion Rail — Zero Scroll-Jacking */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {USE_CASES.items.map((item) => {
            const isExpanded = item.id === activeId;
            const sku =
              SKUS.find((candidate) => candidate.id === item.skuId) ?? SKUS[0];

            return (
              <div
                key={item.id}
                style={{
                  backgroundColor: PALETTE.inkCream,
                  color: PALETTE.inkKraft,
                }}
                className={`flex flex-col justify-between rounded-[2rem] border-2 border-[#241612] p-5 sm:p-6 shadow-[5px_6px_0_#241612] transition-all duration-200 ${
                  isExpanded ? "lg:col-span-6" : "lg:col-span-3"
                }`}
              >
                <div>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`usecase-panel-${item.id}`}
                    onClick={() => {
                      playTactileSound("tap");
                      setActiveId(item.id);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B122B]"
                  >
                    <span className="flex items-center gap-3">
                      <StickerBadge
                        bgColor={item.accentColor}
                        textColor={PALETTE.inkKraft}
                        tiltDeg={0}
                        showTapeCorners={false}
                        className="text-sm font-extrabold"
                      >
                        {item.number}
                      </StickerBadge>
                      <span
                        className="font-display uppercase text-2xl sm:text-3xl tracking-tight"
                        style={{ color: PALETTE.bgPlum }}
                      >
                        {item.title}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#241612] bg-[#F3E7C9] transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4 text-[#241612]" />
                    </span>
                  </button>

                  <div
                    id={`usecase-panel-${item.id}`}
                    className={isExpanded ? "mt-5 block" : "mt-5 hidden lg:block"}
                  >
                    {isExpanded ? (
                      <div className="space-y-5">
                        <p className="font-body text-sm sm:text-base leading-[1.45] text-[#241612]">
                          {item.summary}
                        </p>

                        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                          <div className="sm:col-span-7">
                            <TapedCard tiltDeg={-1.5} tapePosition="top">
                              <h3 className="font-body text-sm font-extrabold uppercase tracking-wide text-[#241612]">
                                {item.cardTitle}
                              </h3>
                              <p className="mt-1 font-body text-xs sm:text-sm leading-[1.45] text-[#241612]">
                                {item.cardCaption}
                              </p>
                            </TapedCard>
                          </div>

                          <div className="flex items-center justify-center gap-2 sm:col-span-5">
                            {/* Hand-drawn SVG arrow accent */}
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 48 32"
                              className="hidden sm:block h-7 w-10 shrink-0 text-[#3B122B]"
                            >
                              <path
                                d="M 4 18 Q 20 8 40 16 M 32 9 L 42 16 L 32 23"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>

                            <div
                              className={
                                reducedMotion
                                  ? ""
                                  : "motion-safe:animate-[spin_18s_linear_infinite]"
                              }
                            >
                              <SkuRollGraphic sku={sku} size={104} />
                            </div>
                          </div>
                        </div>

                        <div className="pt-1">
                          <TactileButton
                            variant="yellow"
                            size="md"
                            soundKind="pop"
                            onClick={() => onSelectSku(item.skuId)}
                          >
                            {USE_CASES.ctaPrefix} {item.skuLabel}
                          </TactileButton>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-between gap-4 pt-2 text-center">
                        <SkuRollGraphic sku={sku} size={88} />
                        <p className="font-body text-xs font-bold text-[#241612]/85">
                          {item.cardTitle}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
