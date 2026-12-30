"use client";

import { useEffect, useRef, useState } from "react";
import { FOOTER, FOOTER_PHYSICS_SKUS } from "@/config/brand";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { FooterPhysicsFallback } from "@/components/ui/FooterPhysicsFallback";
import {
  setupFooterPhysics,
  type FooterPhysicsController,
} from "@/components/physics/footerPhysicsEngine";
import type { FooterPhysicsStageProps } from "@/types/components";

export function FooterPhysicsStage({
  skus,
  onSelectSku,
  className,
}: FooterPhysicsStageProps) {
  const { reducedMotion, preferencesHydrated, playTactileSound } =
    useMotionPreferences();
  const items = skus && skus.length > 0 ? skus : FOOTER_PHYSICS_SKUS;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const isInViewRef = useRef(false);
  const controllerRef = useRef<FooterPhysicsController | null>(null);

  const onSelectSkuRef = useRef(onSelectSku);
  const playSoundRef = useRef(playTactileSound);

  useEffect(() => {
    onSelectSkuRef.current = onSelectSku;
  }, [onSelectSku]);

  useEffect(() => {
    playSoundRef.current = playTactileSound;
  }, [playTactileSound]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (typeof IntersectionObserver === "undefined") {
      isInViewRef.current = true;
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        isInViewRef.current = visible;
        if (visible) {
          setHasEnteredView(true);
          controllerRef.current?.resume();
        } else {
          controllerRef.current?.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!preferencesHydrated || reducedMotion || !hasEnteredView) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const controller = setupFooterPhysics({
      container,
      canvas,
      items,
      isInViewRef,
      onSelectSkuRef,
      playSoundRef,
    });
    controllerRef.current = controller;

    return () => {
      controllerRef.current = null;
      controller?.cleanup();
    };
  }, [hasEnteredView, items, preferencesHydrated, reducedMotion]);

  if (!preferencesHydrated || reducedMotion) {
    return (
      <div
        ref={containerRef}
        style={{ touchAction: "pan-y" }}
        className={
          className
            ? `relative h-[220px] w-full overflow-hidden ${className}`
            : "relative h-[220px] w-full overflow-hidden"
        }
      >
        <FooterPhysicsFallback skus={items} onSelectSku={onSelectSku} />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{ touchAction: "pan-y" }}
      className={
        className
          ? `relative h-[220px] w-full overflow-hidden select-none ${className}`
          : "relative h-[220px] w-full overflow-hidden select-none"
      }
    >
      <canvas
        ref={canvasRef}
        style={{ touchAction: "pan-y" }}
        aria-label={FOOTER.physicsStageAriaLabel}
        className="block h-[220px] w-full cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}

export default FooterPhysicsStage;
