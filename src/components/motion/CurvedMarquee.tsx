"use client";

import { useEffect, useId, useMemo, useRef } from "react";
import { MARQUEE, PALETTE, SKUS } from "@/config/brand";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import type { CurvedMarqueeProps } from "@/types/components";

const WAVE_PATH =
  "M -240 80 C 0 36, 240 124, 480 80 C 720 36, 960 124, 1200 80 C 1440 36, 1680 124, 1920 80";
const REPEAT_COUNT = 6;
const GLYPH_GAP_SPACES = "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";

export function CurvedMarquee({
  text,
  speedPxPerSec,
  className,
}: CurvedMarqueeProps) {
  const { reducedMotion } = useMotionPreferences();
  const pathId = useId();

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const firstUnitRef = useRef<SVGTSpanElement | null>(null);
  const glyphRefs = useRef<Array<SVGGElement | null>>([]);
  const isVisibleRef = useRef(false);
  const offsetRef = useRef(0);

  const phrase = useMemo(
    () => (text ?? MARQUEE.text).trim().toUpperCase(),
    [text]
  );
  const unitText = useMemo(() => `${phrase}${GLYPH_GAP_SPACES}`, [phrase]);
  const effectiveSpeed = Math.min(
    Math.max(speedPxPerSec ?? MARQUEE.speedPxPerSec, 1),
    38
  );

  const glyphIndices = useMemo(
    () => Array.from({ length: REPEAT_COUNT }, (_, i) => i),
    []
  );

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const pathEl = pathRef.current;
    const textPathEl = textPathRef.current;
    if (!wrapper || !pathEl || !textPathEl) return;

    const totalLen = pathEl.getTotalLength();

    const measureUnitLen = (): number => {
      try {
        if (firstUnitRef.current) {
          const len = firstUnitRef.current.getComputedTextLength();
          if (len > 40) return len;
        }
        const subLen = textPathEl.getSubStringLength(0, unitText.length);
        if (subLen > 40) return subLen;
      } catch {
        // Fallback estimate if SVG text layout is unavailable
      }
      return unitText.length * 13;
    };

    let unitLen = measureUnitLen();
    let gapHalf = 22;

    const measureGapHalf = () => {
      try {
        if (firstUnitRef.current) {
          const full = firstUnitRef.current.getComputedTextLength();
          const withoutGap = firstUnitRef.current.getSubStringLength(
            0,
            phrase.length
          );
          if (full > withoutGap && full - withoutGap > 8) {
            gapHalf = (full - withoutGap) / 2;
          }
        }
      } catch {
        gapHalf = 22;
      }
    };
    measureGapHalf();

    const updateFrame = (currentOffset: number) => {
      textPathEl.setAttribute("startOffset", `${currentOffset.toFixed(2)}`);

      for (let i = 0; i < REPEAT_COUNT; i += 1) {
        const glyphEl = glyphRefs.current[i];
        if (!glyphEl) continue;

        const d = currentOffset + (i + 1) * unitLen - gapHalf;
        if (d < 12 || d > totalLen - 12) {
          glyphEl.style.opacity = "0";
          continue;
        }

        const p1 = pathEl.getPointAtLength(d);
        const p2 = pathEl.getPointAtLength(Math.min(totalLen, d + 1.5));
        const angleDeg =
          (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;

        glyphEl.setAttribute(
          "transform",
          `translate(${p1.x.toFixed(2)}, ${p1.y.toFixed(2)}) rotate(${angleDeg.toFixed(2)})`
        );
        glyphEl.style.opacity = "1";
      }
    };

    // Place initial positions immediately (also covers reducedMotion static view)
    offsetRef.current = unitLen > 0 ? offsetRef.current % unitLen : 0;
    if (Number.isNaN(offsetRef.current)) {
      offsetRef.current = 0;
    }
    updateFrame(offsetRef.current);

    if (reducedMotion) {
      isVisibleRef.current = false;
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    let rafId = 0;
    let lastTime = 0;

    const tick = (now: number) => {
      if (!isVisibleRef.current) {
        rafId = 0;
        lastTime = 0;
        return;
      }

      if (lastTime === 0) {
        lastTime = now;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      offsetRef.current -= effectiveSpeed * dt;
      if (offsetRef.current <= -unitLen) {
        offsetRef.current += unitLen;
      }

      updateFrame(offsetRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === 0 && isVisibleRef.current) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = 0;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const visible = Boolean(entry?.isIntersecting);
        isVisibleRef.current = visible;
        if (visible) {
          unitLen = measureUnitLen();
          measureGapHalf();
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(wrapper);

    return () => {
      stopLoop();
      observer.disconnect();
    };
  }, [effectiveSpeed, phrase, reducedMotion, unitText]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={
        className
          ? `w-full overflow-hidden select-none ${className}`
          : "w-full overflow-hidden select-none"
      }
    >
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
        className="block h-[96px] w-full sm:h-[120px] md:h-[144px]"
      >
        <defs>
          <path id={pathId} ref={pathRef} d={WAVE_PATH} fill="none" />
        </defs>

        {/* Crisp tactile ribbon border */}
        <use
          href={`#${pathId}`}
          aria-hidden="true"
          focusable="false"
          stroke={PALETTE.inkKraft}
          strokeWidth={58}
          strokeLinecap="round"
          fill="none"
        />
        <use
          href={`#${pathId}`}
          aria-hidden="true"
          focusable="false"
          stroke={PALETTE.bgPink}
          strokeWidth={52}
          strokeLinecap="round"
          fill="none"
        />

        <text
          aria-hidden="true"
          focusable="false"
          fill={PALETTE.bgPlum}
          fontSize="21"
          fontWeight="800"
          letterSpacing="2.2"
          dominantBaseline="central"
          className="font-display uppercase"
        >
          <textPath
            ref={textPathRef}
            href={`#${pathId}`}
            startOffset="0"
            aria-hidden="true"
            focusable="false"
          >
            <tspan ref={firstUnitRef} aria-hidden="true" focusable="false">
              {unitText}
            </tspan>
            {glyphIndices.slice(1).map((idx) => (
              <tspan key={idx} aria-hidden="true" focusable="false">
                {unitText}
              </tspan>
            ))}
          </textPath>
        </text>

        {glyphIndices.map((idx) => {
          const sku = SKUS[idx % SKUS.length];
          return (
            <g
              key={`glyph-${idx}`}
              aria-hidden="true"
              focusable="false"
              ref={(el) => {
                glyphRefs.current[idx] = el;
              }}
              style={{ opacity: 0 }}
            >
              <circle
                r={13}
                fill={sku.accentColor}
                stroke={PALETTE.inkKraft}
                strokeWidth={2}
              />
              <circle
                r={5.8}
                fill={sku.coreColor}
                stroke={PALETTE.inkKraft}
                strokeWidth={1.5}
              />
              <circle r={2.6} fill={PALETTE.bgPink} />
              <line
                x1={8}
                y1={-7}
                x2={13}
                y2={-7}
                stroke={PALETTE.inkKraft}
                strokeWidth={1.8}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
