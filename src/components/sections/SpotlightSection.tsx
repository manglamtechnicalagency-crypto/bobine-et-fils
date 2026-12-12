"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { PALETTE, SKUS, SPOTLIGHT_UI } from "@/config/brand";
import type { SpotlightSectionProps } from "@/types/components";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { useStockistDrawer } from "@/components/layout/StockistDrawerProvider";
import { CurveDivider } from "@/components/layout/CurveDivider";
import { useScrollChoreography } from "@/components/motion/useScrollChoreography";
import { SkuRollGraphic } from "@/components/ui/SkuRollGraphic";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { TactileButton } from "@/components/ui/TactileButton";
import { TapedCard } from "@/components/ui/TapedCard";

export function SpotlightSection({
  activeSkuId,
  onSelectSku,
}: SpotlightSectionProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const { playTactileSound } = useMotionPreferences();
  const { openDrawer } = useStockistDrawer();
  const sectionRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useScrollChoreography(sectionRef, (_ctx, gsap) => {
    const scope = sectionRef.current;
    if (!scope) return;

    const scrubCfg = {
      trigger: scope,
      start: "top bottom",
      end: "bottom top",
      scrub: 0.55,
    };

    gsap.fromTo(
      '[data-scroll="spotlight-roll"]',
      { rotation: -22, scale: 0.94 },
      { rotation: 30, scale: 1.04, ease: "none", scrollTrigger: scrubCfg }
    );

    gsap.fromTo(
      '[data-scroll="spotlight-card-left"]',
      { y: 20 },
      { y: -20, ease: "none", scrollTrigger: scrubCfg }
    );

    gsap.fromTo(
      '[data-scroll="spotlight-card-right"]',
      { y: -16 },
      { y: 20, ease: "none", scrollTrigger: scrubCfg }
    );

    const specItems = scope.querySelectorAll('[data-scroll="spotlight-spec"]');
    if (
      specItems.length > 0 &&
      specItems[0].getBoundingClientRect().top > window.innerHeight * 0.9
    ) {
      gsap.from(specItems, {
        y: 16,
        duration: 0.25,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: specItems[0],
          start: "top 88%",
          once: true,
        },
      });
    }
  });

  const activeIndex = Math.max(
    0,
    SKUS.findIndex((sku) => sku.id === activeSkuId)
  );
  const activeSku = SKUS[activeIndex] ?? SKUS[0];

  const handleSelect = (index: number) => {
    const nextSku = SKUS[index];
    if (!nextSku) return;
    playTactileSound("snap");
    onSelectSku(nextSku.id);
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % SKUS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + SKUS.length) % SKUS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = SKUS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      handleSelect(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const isDisplayYellow = activeSku.displayColor === PALETTE.displayYellow;
  const titleStyle: CSSProperties = {
    color: activeSku.displayColor ?? activeSku.spotlightInk,
    ...(isDisplayYellow
      ? {
          WebkitTextStroke: "3px #4A0F3D",
          paintOrder: "stroke fill",
        }
      : {}),
  };

  const [leftPhoto, rightPhoto] = SPOTLIGHT_UI.lifestyleImages;

  return (
    <section
      ref={sectionRef}
      id={SPOTLIGHT_UI.id}
      className="relative overflow-x-clip paper-grain transition-colors duration-300"
      style={{
        backgroundColor: activeSku.spotlightBg,
        color: activeSku.spotlightInk,
      }}
    >
      <CurveDivider
        topColor={PALETTE.bgPlum}
        bottomColor={activeSku.spotlightBg}
        variant="wave"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Horizontal SKU Selector Tablist */}
        <div className="flex flex-col items-center text-center">
          <p
            className="font-body text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em]"
            style={{ color: activeSku.spotlightInk }}
          >
            {SPOTLIGHT_UI.eyebrow}
          </p>

          <div
            role="tablist"
            aria-label={SPOTLIGHT_UI.tablistAriaLabel}
            className="mt-4 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border-2 border-[#241612] bg-[#FFF7F0] p-1.5 shadow-[4px_5px_0_#241612]"
          >
            {SKUS.map((sku, index) => {
              const isSelected = sku.id === activeSku.id;
              return (
                <button
                  key={sku.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`sku-tab-${sku.id}`}
                  aria-selected={isSelected}
                  aria-controls={`sku-panel-${sku.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelect(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  style={
                    isSelected
                      ? {
                          backgroundColor: sku.accentColor,
                          color: sku.badgeInk,
                        }
                      : {
                          backgroundColor: "transparent",
                          color: PALETTE.inkKraft,
                        }
                  }
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-1.5 font-body text-xs sm:text-sm font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B122B] ${
                    isSelected
                      ? "border-[#241612] shadow-[2px_2px_0_#241612]"
                      : "border-transparent hover:bg-[#F3E7C9]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: sku.accentColor }}
                    className="inline-block h-3 w-3 rounded-full border border-[#241612]"
                  />
                  <span>{sku.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Non-Overlapping Tabpanel */}
        <div
          role="tabpanel"
          id={`sku-panel-${activeSku.id}`}
          aria-labelledby={`sku-tab-${activeSku.id}`}
          className="mt-10"
        >
          {/* Oversized SKU Title — cleanly separated above center SkuRollGraphic */}
          <div className="flex flex-col items-center text-center">
            <StickerBadge
              bgColor={activeSku.accentColor}
              textColor={activeSku.badgeInk}
              tiltDeg={-2}
              className="text-xs sm:text-sm uppercase tracking-wider"
            >
              {activeSku.subtitle}
            </StickerBadge>

            <h2
              className="mt-4 font-display uppercase text-5xl sm:text-7xl lg:text-8xl leading-[0.92] tracking-tight type-extruded"
              style={titleStyle}
            >
              {activeSku.name}
            </h2>

            <p
              className="mt-3 font-body text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em]"
              style={{ color: activeSku.spotlightInk }}
            >
              {activeSku.category}
            </p>
          </div>

          {/* Stage Grid: Flanking Tilted Lifestyle Cards + Centered SkuRollGraphic */}
          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Lifestyle Card */}
            <div data-scroll="spotlight-card-left" className="order-2 lg:order-1 lg:col-span-3">
              <TapedCard
                tiltDeg={activeSku.cards[0].tiltDeg}
                tapePosition="corners"
              >
                <div className="overflow-hidden rounded-xl border-2 border-[#241612] bg-[#F3E7C9]">
                  <Image
                    src={leftPhoto.src}
                    alt={leftPhoto.alt}
                    width={leftPhoto.width}
                    height={leftPhoto.height}
                    sizes="(max-width: 1024px) 100vw, 280px"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <div className="mt-3.5">
                  <span
                    style={{
                      backgroundColor: activeSku.accentColor,
                      color: activeSku.badgeInk,
                    }}
                    className="inline-block rounded-full border-2 border-[#241612] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
                  >
                    {SPOTLIGHT_UI.cardVariantLabels[activeSku.cards[0].variant]}
                  </span>
                  <h3 className="mt-2.5 font-body text-sm sm:text-base font-extrabold uppercase tracking-wide text-[#24101E]">
                    {activeSku.cards[0].title}
                  </h3>
                  <p className="mt-1 font-body text-sm leading-[1.45] text-[#24101E]">
                    {activeSku.cards[0].caption}
                  </p>
                </div>
              </TapedCard>
            </div>

            {/* Center Roll + Description + Torn-Sticker TactileButton CTA */}
            <div className="order-1 flex flex-col items-center text-center lg:order-2 lg:col-span-6">
              <div
                data-scroll="spotlight-roll"
                className="relative flex items-center justify-center py-2 will-change-transform"
              >
                <SkuRollGraphic
                  sku={activeSku}
                  size="lg"
                  backdropTone={activeSku.spotlightBg}
                  className="h-48 w-48 sm:h-56 sm:w-56"
                />
              </div>

              <p
                className="mt-5 max-w-lg font-body text-base sm:text-lg font-semibold leading-[1.45]"
                style={{ color: activeSku.spotlightInk }}
              >
                {activeSku.description}
              </p>

              <div className="mt-6">
                <TactileButton
                  variant="torn-sticker"
                  size="lg"
                  soundKind="peel"
                  aria-expanded={detailsOpen}
                  aria-controls={`spotlight-details-${activeSku.id}`}
                  onClick={() => setDetailsOpen((prev) => !prev)}
                >
                  {detailsOpen
                    ? SPOTLIGHT_UI.closeDetailsLabel
                    : activeSku.ctaLabel}
                </TactileButton>
              </div>
            </div>

            {/* Right Lifestyle Card */}
            <div data-scroll="spotlight-card-right" className="order-3 lg:col-span-3">
              <TapedCard
                tiltDeg={activeSku.cards[1].tiltDeg}
                tapePosition="corners"
              >
                <div className="overflow-hidden rounded-xl border-2 border-[#241612] bg-[#F3E7C9]">
                  <Image
                    src={rightPhoto.src}
                    alt={rightPhoto.alt}
                    width={rightPhoto.width}
                    height={rightPhoto.height}
                    sizes="(max-width: 1024px) 100vw, 280px"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <div className="mt-3.5">
                  <span
                    style={{
                      backgroundColor: activeSku.accentColor,
                      color: activeSku.badgeInk,
                    }}
                    className="inline-block rounded-full border-2 border-[#241612] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider"
                  >
                    {SPOTLIGHT_UI.cardVariantLabels[activeSku.cards[1].variant]}
                  </span>
                  <h3 className="mt-2.5 font-body text-sm sm:text-base font-extrabold uppercase tracking-wide text-[#24101E]">
                    {activeSku.cards[1].title}
                  </h3>
                  <p className="mt-1 font-body text-sm leading-[1.45] text-[#24101E]">
                    {activeSku.cards[1].caption}
                  </p>
                </div>
              </TapedCard>
            </div>
          </div>

          {/* Inline Accessible Datasheet Drawer */}
          {detailsOpen ? (
            <div
              id={`spotlight-details-${activeSku.id}`}
              style={{
                backgroundColor: PALETTE.inkCream,
                color: PALETTE.inkKraft,
              }}
              className="mt-8 rounded-2xl border-2 border-[#241612] p-6 sm:p-8 shadow-[5px_6px_0_#241612]"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-body text-xs font-extrabold uppercase tracking-widest text-[#4A0F3D]">
                    {SPOTLIGHT_UI.datasheetHeading}
                  </p>
                  <h3 className="mt-1 font-display uppercase text-2xl sm:text-3xl text-[#24101E]">
                    {activeSku.name} — {activeSku.subtitle}
                  </h3>
                </div>
                <TactileButton
                  variant="yellow"
                  size="md"
                  soundKind="tap"
                  aria-haspopup="dialog"
                  onClick={() => openDrawer("All")}
                >
                  {SPOTLIGHT_UI.datasheetActionLabel}
                </TactileButton>
              </div>

              <p className="mt-4 font-body text-sm sm:text-base leading-[1.45] text-[#24101E]">
                {activeSku.description}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activeSku.cards.map((card) => (
                  <div
                    key={card.id}
                    className="rounded-xl border-2 border-[#241612] bg-[#F3E7C9]/65 p-4"
                  >
                    <p className="font-body text-xs font-extrabold uppercase tracking-wider text-[#24101E]">
                      {card.title}
                    </p>
                    <p className="mt-1 font-body text-sm leading-[1.45] text-[#24101E]">
                      {card.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* 4-Cell Technical Specs Strip */}
          <div className="mt-10">
            <h3
              className="sr-only"
              style={{ color: activeSku.spotlightInk }}
            >
              {SPOTLIGHT_UI.specsTitle}
            </h3>
            <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {(
                Object.keys(SPOTLIGHT_UI.specLabels) as Array<
                  keyof typeof SPOTLIGHT_UI.specLabels
                >
              ).map((key) => (
                <div
                  key={key}
                  data-scroll="spotlight-spec"
                  style={{
                    backgroundColor: PALETTE.inkCream,
                    color: PALETTE.inkKraft,
                  }}
                  className="rounded-2xl border-2 border-[#241612] p-4 shadow-[3px_4px_0_#241612]"
                >
                  <dt className="font-body text-xs font-extrabold uppercase tracking-wider text-[#4A0F3D]">
                    {SPOTLIGHT_UI.specLabels[key]}
                  </dt>
                  <dd className="mt-1 font-body text-sm sm:text-base font-extrabold text-[#24101E]">
                    {activeSku.specs[key]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <CurveDivider
        topColor={activeSku.spotlightBg}
        bottomColor={PALETTE.bgPink}
        variant="hill"
      />
    </section>
  );
}
