"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { PALETTE, SKUS, USE_CASES } from "@/config/brand";
import type { UseCaseId } from "@/types/brand";
import type { UseCaseSectionProps } from "@/types/components";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { useScrollChoreography } from "@/components/motion/useScrollChoreography";
import { SkuRollGraphic } from "@/components/ui/SkuRollGraphic";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { TapedCard } from "@/components/ui/TapedCard";

export function UseCaseSection({ onSelectSku }: UseCaseSectionProps) {
  const [activeId, setActiveId] = useState<UseCaseId | null>(
    USE_CASES.items[0].id
  );
  const { reducedMotion, playTactileSound } = useMotionPreferences();
  const sectionRef = useRef<HTMLElement | null>(null);

  useScrollChoreography(sectionRef, (_ctx, gsap) => {
    const scope = sectionRef.current;
    if (!scope) return;

    const cards = scope.querySelectorAll('[data-scroll="usecase-card"]');
    cards.forEach((card) => {
      if (card.getBoundingClientRect().top > window.innerHeight * 0.9) {
        gsap.from(card, {
          y: 20,
          duration: 0.26,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });
      }
    });

    gsap.fromTo(
      '[data-scroll="usecase-header-roll"]',
      { rotation: -16 },
      {
        rotation: 24,
        ease: "none",
        scrollTrigger: {
          trigger: scope,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      }
    );
  });

  return (
    <section
      ref={sectionRef}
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
            className="mt-2 font-display uppercase text-4xl sm:text-6xl lg:text-7xl leading-[0.94] tracking-tight type-extruded"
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

        {/* Interactive 4-Panel Accessible Accordion — Full SSR HTML, Zero Scroll-Jacking */}
        <div className="mt-10 flex flex-col gap-5">
          {USE_CASES.items.map((item) => {
            const isExpanded = item.id === activeId;
            const sku =
              SKUS.find((candidate) => candidate.id === item.skuId) ?? SKUS[0];

            return (
              <div
                key={item.id}
                data-scroll="usecase-card"
                style={{
                  backgroundColor: PALETTE.inkCream,
                  color: PALETTE.inkKraft,
                }}
                className="rounded-[2rem] border-2 border-[#241612] p-5 sm:p-7 shadow-[5px_6px_0_#241612]"
              >
                <button
                  id={`usecase-trigger-${item.id}`}
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`usecase-panel-${item.id}`}
                  onClick={() => {
                    playTactileSound("tap");
                    setActiveId((prev) => (prev === item.id ? null : item.id));
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B122B]"
                >
                  <span className="flex flex-wrap items-center gap-3 sm:gap-4">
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
                      className="font-display uppercase text-3xl sm:text-5xl lg:text-6xl leading-[0.94] tracking-tight type-extruded"
                      style={{ color: PALETTE.bgPlum }}
                    >
                      {item.title}
                    </span>

                    <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#241612]/30 bg-[#F3E7C9] px-3 py-1 font-body text-xs font-extrabold text-[#24101E]">
                      <span data-scroll="usecase-header-roll" className="inline-flex">
                        <SkuRollGraphic
                          sku={sku}
                          size="sm"
                          backdropTone={PALETTE.inkCream}
                          className="h-6 w-6"
                        />
                      </span>
                      <span>{item.skuLabel}</span>
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#241612] bg-[#F3E7C9] transition-transform duration-200 ${
                      isExpanded ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    <ChevronDown
                      className="h-4 w-4 text-[#24101E]"
                      aria-hidden="true"
                      focusable="false"
                    />
                  </span>
                </button>

                <div
                  id={`usecase-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`usecase-trigger-${item.id}`}
                  inert={!isExpanded}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="px-1 pt-7 pb-2 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                      {/* Lane 1: Summary & Direct View Product CTA */}
                      <div className="space-y-5 lg:col-span-5">
                        <p className="font-body text-sm sm:text-base leading-[1.45] text-[#24101E]">
                          {item.summary}
                        </p>

                        <div>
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

                      {/* Lane 2: Pinned Tilted TapedCard with Editorial Photo */}
                      <div className="lg:col-span-4">
                        <TapedCard tiltDeg={-1} tapePosition="top">
                          <div className="overflow-hidden rounded-xl border-2 border-[#241612] bg-[#F3E7C9]">
                            <Image
                              src={item.image.src}
                              alt={item.image.alt}
                              width={item.image.width}
                              height={item.image.height}
                              sizes="(max-width: 1024px) 100vw, 360px"
                              className="aspect-[4/3] w-full object-cover"
                            />
                          </div>
                          <h3 className="mt-3 font-body text-sm font-extrabold uppercase tracking-wide text-[#24101E]">
                            {item.cardTitle}
                          </h3>
                          <p className="mt-1 font-body text-xs sm:text-sm leading-[1.45] text-[#24101E]">
                            {item.cardCaption}
                          </p>
                        </TapedCard>
                      </div>

                      {/* Lane 3: Arrow + Rotating/Static SkuRollGraphic Badge */}
                      <div className="flex items-center justify-center gap-3 lg:col-span-3">
                        <svg
                          aria-hidden="true"
                          focusable="false"
                          viewBox="0 0 48 32"
                          className="hidden sm:block h-7 w-10 shrink-0 text-[#4A0F3D]"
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
                          <SkuRollGraphic
                            sku={sku}
                            size="sm"
                            backdropTone={PALETTE.inkCream}
                            className="h-24 w-24"
                          />
                        </div>
                      </div>
                    </div>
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
