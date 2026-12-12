"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import {
  DEFAULT_SKU_ID,
  FOOTER_PHYSICS_SKUS,
  SKUS,
  SPOTLIGHT_UI,
} from "@/config/brand";
import type { SkuId } from "@/types/brand";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { PreloaderCurtain } from "@/components/motion/PreloaderCurtain";
import { ScrollTapeProgress } from "@/components/motion/ScrollTapeProgress";
import { TextUnfold } from "@/components/motion/TextUnfold";
import { CurvedMarquee } from "@/components/motion/CurvedMarquee";
import { HeroSection } from "@/components/sections/HeroSection";
import { DeskCollageSection } from "@/components/sections/DeskCollageSection";
import { SpotlightSection } from "@/components/sections/SpotlightSection";
import { UseCaseSection } from "@/components/sections/UseCaseSection";
import { ClosingBannerSection } from "@/components/sections/ClosingBannerSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroTapeFallback } from "@/components/ui/HeroTapeFallback";
import { FooterPhysicsFallback } from "@/components/ui/FooterPhysicsFallback";

const HERO_SKU = SKUS[0];

const DynamicHeroTapeScene = dynamic(
  () => import("@/components/webgl/HeroTapeScene"),
  {
    ssr: false,
    loading: () => <HeroTapeFallback activeSku={HERO_SKU} />,
  }
);

const DynamicFooterPhysicsStage = dynamic(
  () => import("@/components/physics/FooterPhysicsStage"),
  {
    ssr: false,
    loading: () => <FooterPhysicsFallback skus={FOOTER_PHYSICS_SKUS} />,
  }
);

export function HomePageClient() {
  const [selectedSkuId, setSelectedSkuId] = useState<SkuId>(DEFAULT_SKU_ID);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion, playTactileSound } = useMotionPreferences();

  const handleSelectSkuFromTab = useCallback((skuId: SkuId) => {
    setSelectedSkuId(skuId);
  }, []);

  const handleSelectSku = useCallback(
    (skuId: SkuId) => {
      setSelectedSkuId(skuId);
      playTactileSound("pop");
      document.getElementById(SPOTLIGHT_UI.id)?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [playTactileSound, reducedMotion]
  );

  return (
    <>
      <PreloaderCurtain />
      <ScrollTapeProgress />

      <main id="main-content" tabIndex={-1}>
        <HeroSection
          sectionRef={heroSectionRef}
          tapeSceneSlot={
            <DynamicHeroTapeScene
              scrollTargetRef={heroSectionRef}
              activeSku={HERO_SKU}
            />
          }
        />

        <DeskCollageSection
          RevealWrapper={TextUnfold}
          marqueeSlot={<CurvedMarquee />}
        />

        <SpotlightSection
          activeSkuId={selectedSkuId}
          onSelectSku={handleSelectSkuFromTab}
        />

        <UseCaseSection onSelectSku={handleSelectSku} />

        <ClosingBannerSection />
      </main>

      <FooterSection
        onSelectSku={handleSelectSku}
        physicsSlot={
          <DynamicFooterPhysicsStage
            skus={FOOTER_PHYSICS_SKUS}
            onSelectSku={handleSelectSku}
          />
        }
      />
    </>
  );
}
