"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import type { TextUnfoldProps } from "@/types/components";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function TextUnfold({ children, delay = 0, className }: TextUnfoldProps) {
  const { reducedMotion } = useMotionPreferences();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    if (reducedMotion) {
      gsap.set(content, { clearProps: "all", opacity: 1, y: 0, yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const rect = container.getBoundingClientRect();
      const alreadyInView = rect.top <= window.innerHeight * 0.88;

      if (alreadyInView) {
        gsap.fromTo(
          content,
          { yPercent: 20, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.26,
            delay,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      } else {
        gsap.fromTo(
          content,
          { yPercent: 24, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.26,
            delay,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: container,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, container);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, delay]);

  if (reducedMotion) {
    return (
      <div
        ref={containerRef}
        className={className}
        style={{ opacity: 1, transform: "none" }}
      >
        <div ref={contentRef} style={{ opacity: 1, transform: "none" }}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={className ? `overflow-hidden ${className}` : "overflow-hidden"}
    >
      <div ref={contentRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
