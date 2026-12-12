"use client";

import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { FOOTER, PALETTE, SKUS } from "@/config/brand";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import type { SkuItem } from "@/types/brand";
import type { FooterPhysicsStageProps } from "@/types/components";

const STAGE_HEIGHT = 220;
const WALL_THICKNESS = 60;

interface RollMeta {
  sku: SkuItem;
  radius: number;
}

interface MouseWithHandlers extends Matter.Mouse {
  mousewheel?: EventListener;
  mousemove?: EventListener;
  mousedown?: EventListener;
  mouseup?: EventListener;
}

function getRollRadius(stageWidth: number, index: number): number {
  const base = stageWidth < 480 ? 30 : 38;
  const variance = index % 2 === 0 ? 3 : -2;
  return base + variance;
}

function drawTapeRoll(
  ctx: CanvasRenderingContext2D,
  body: Matter.Body,
  meta: RollMeta
): void {
  const { x, y } = body.position;
  const { radius, sku } = meta;
  const coreRadius = radius * 0.46;
  const holeRadius = radius * 0.25;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(body.angle);

  // Tactile ink drop shadow (rotated lightly in local space via offset)
  ctx.beginPath();
  ctx.arc(2.5, 3.5, radius, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.inkKraft;
  ctx.fill();

  // Outer colored tape body
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = sku.accentColor;
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = PALETTE.inkKraft;
  ctx.stroke();

  // Subtle concentric paper groove
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.76, 0, Math.PI * 2);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = "rgba(36, 22, 18, 0.22)";
  ctx.stroke();

  // Inner cardboard core
  ctx.beginPath();
  ctx.arc(0, 0, coreRadius, 0, Math.PI * 2);
  ctx.fillStyle = sku.coreColor;
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = PALETTE.inkKraft;
  ctx.stroke();

  // Hollow center revealing plum stage
  ctx.beginPath();
  ctx.arc(0, 0, holeRadius, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.bgPlum;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = PALETTE.inkKraft;
  ctx.stroke();

  // Small adhesive tape end notch
  ctx.beginPath();
  ctx.moveTo(radius * 0.68, -radius * 0.45);
  ctx.lineTo(radius * 0.96, -radius * 0.28);
  ctx.lineWidth = 2;
  ctx.strokeStyle = PALETTE.inkKraft;
  ctx.stroke();

  // Rotated SKU label tag at bottom rim of roll
  const tagText = sku.tabLabel.toUpperCase();
  ctx.font = `800 ${radius < 34 ? 8 : 9}px sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const metrics = ctx.measureText(tagText);
  const pillW = Math.min(radius * 1.9, metrics.width + 10);
  const pillH = radius < 34 ? 13 : 15;
  const pillY = radius * 0.64;

  ctx.beginPath();
  ctx.roundRect(-pillW / 2, pillY - pillH / 2, pillW, pillH, 4);
  ctx.fillStyle = PALETTE.inkCream;
  ctx.fill();
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = PALETTE.inkKraft;
  ctx.stroke();

  ctx.fillStyle = PALETTE.inkKraft;
  ctx.fillText(tagText, 0, pillY + 0.5, pillW - 6);

  ctx.restore();
}

export function FooterPhysicsStage({
  skus,
  onSelectSku,
  className,
}: FooterPhysicsStageProps) {
  const { reducedMotion, preferencesHydrated, playTactileSound } =
    useMotionPreferences();
  const items = skus && skus.length > 0 ? skus : SKUS;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const isInViewRef = useRef(false);
  const pauseSimRef = useRef<(() => void) | null>(null);
  const resumeSimRef = useRef<(() => void) | null>(null);

  const onSelectSkuRef = useRef(onSelectSku);
  onSelectSkuRef.current = onSelectSku;

  const playSoundRef = useRef(playTactileSound);
  playSoundRef.current = playTactileSound;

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
          resumeSimRef.current?.();
        } else {
          pauseSimRef.current?.();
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

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stageWidth = Math.max(container.clientWidth, 300);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncCanvasSize = (width: number) => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(STAGE_HEIGHT * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${STAGE_HEIGHT}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize(stageWidth);

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.05, scale: 0.001 },
    });
    const runner = Matter.Runner.create();

    const makeWalls = (width: number) => {
      const floor = Matter.Bodies.rectangle(
        width / 2,
        STAGE_HEIGHT + WALL_THICKNESS / 2 - 4,
        width + WALL_THICKNESS * 2,
        WALL_THICKNESS,
        { isStatic: true, label: "wall-floor" }
      );
      const ceiling = Matter.Bodies.rectangle(
        width / 2,
        -WALL_THICKNESS / 2 - 20,
        width + WALL_THICKNESS * 2,
        WALL_THICKNESS,
        { isStatic: true, label: "wall-ceiling" }
      );
      const leftWall = Matter.Bodies.rectangle(
        -WALL_THICKNESS / 2,
        STAGE_HEIGHT / 2,
        WALL_THICKNESS,
        STAGE_HEIGHT + WALL_THICKNESS * 2,
        { isStatic: true, label: "wall-left" }
      );
      const rightWall = Matter.Bodies.rectangle(
        width + WALL_THICKNESS / 2,
        STAGE_HEIGHT / 2,
        WALL_THICKNESS,
        STAGE_HEIGHT + WALL_THICKNESS * 2,
        { isStatic: true, label: "wall-right" }
      );
      return [floor, ceiling, leftWall, rightWall];
    };

    let walls = makeWalls(stageWidth);

    const bodyMetaMap = new Map<number, RollMeta>();
    const rollBodies: Matter.Body[] = items.map((sku, idx) => {
      const radius = getRollRadius(stageWidth, idx);
      const spacing = stageWidth / (items.length + 1);
      const startX = spacing * (idx + 1);
      const startY = 36 + (idx % 2) * 18;

      const body = Matter.Bodies.circle(startX, startY, radius, {
        restitution: 0.65,
        frictionAir: 0.015,
        friction: 0.25,
        density: 0.002,
        angle: (idx - 1.5) * 0.22,
        label: sku.id,
      });
      bodyMetaMap.set(body.id, { sku, radius });
      return body;
    });

    const mouse = Matter.Mouse.create(canvas) as MouseWithHandlers;
    mouse.pixelRatio = dpr;

    // Critical zero scroll-jacking: remove Matter.Mouse wheel & touch-blocking listeners
    if (mouse.mousewheel) {
      mouse.element.removeEventListener("wheel", mouse.mousewheel);
      mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);
    }
    if (mouse.mousemove) {
      mouse.element.removeEventListener("touchmove", mouse.mousemove);
    }
    if (mouse.mousedown) {
      mouse.element.removeEventListener("touchstart", mouse.mousedown);
    }
    if (mouse.mouseup) {
      mouse.element.removeEventListener("touchend", mouse.mouseup);
    }

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    });

    Matter.Composite.add(engine.world, [...walls, ...rollBodies, mouseConstraint]);

    let rafId = 0;
    let isSimActive = false;
    let isDragging = false;
    let isSettled = false;
    let tickCount = 0;
    let settledTicks = 0;
    let disposed = false;

    const renderFrame = () => {
      ctx.clearRect(0, 0, stageWidth, STAGE_HEIGHT);
      for (const body of rollBodies) {
        const meta = bodyMetaMap.get(body.id);
        if (meta) {
          drawTapeRoll(ctx, body, meta);
        }
      }
    };

    const drawLoop = () => {
      if (disposed || !isSimActive) {
        rafId = 0;
        return;
      }
      renderFrame();
      rafId = window.requestAnimationFrame(drawLoop);
    };

    const startSimulation = () => {
      if (disposed || isSimActive || !isInViewRef.current) return;
      isSimActive = true;
      isSettled = false;
      tickCount = 0;
      settledTicks = 0;
      Matter.Runner.run(runner, engine);
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(drawLoop);
      }
    };

    const stopSimulation = () => {
      if (!isSimActive) return;
      isSimActive = false;
      Matter.Runner.stop(runner);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      renderFrame();
    };

    pauseSimRef.current = () => {
      stopSimulation();
    };

    resumeSimRef.current = () => {
      if (!isSettled) {
        startSimulation();
      }
    };

    const handleAfterUpdate = () => {
      tickCount += 1;
      const allSettled =
        !isDragging &&
        rollBodies.every(
          (body) => body.speed < 0.05 && body.angularSpeed < 0.01
        );

      if (tickCount > 30 && allSettled) {
        settledTicks += 1;
        if (settledTicks >= 10) {
          isSettled = true;
          stopSimulation();
        }
      } else {
        settledTicks = 0;
      }
    };

    const handleStartDrag = () => {
      isDragging = true;
      isSettled = false;
      settledTicks = 0;
      startSimulation();
    };

    const handleEndDrag = () => {
      isDragging = false;
      tickCount = 0;
      settledTicks = 0;
    };

    Matter.Events.on(engine, "afterUpdate", handleAfterUpdate);
    Matter.Events.on(mouseConstraint, "startdrag", handleStartDrag);
    Matter.Events.on(mouseConstraint, "enddrag", handleEndDrag);

    let pointerStart: { x: number; y: number } | null = null;

    const getCanvasCoords = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handlePointerDown = (e: PointerEvent) => {
      const pos = getCanvasCoords(e);
      pointerStart = pos;

      if (e.pointerType !== "mouse") {
        mouse.position.x = pos.x;
        mouse.position.y = pos.y;
        mouse.button = 0;
      }

      tickCount = 0;
      startSimulation();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && pointerStart) {
        const pos = getCanvasCoords(e);
        mouse.position.x = pos.x;
        mouse.position.y = pos.y;
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const pos = getCanvasCoords(e);
      if (e.pointerType !== "mouse") {
        mouse.button = -1;
      }

      if (pointerStart) {
        const dist = Math.hypot(pos.x - pointerStart.x, pos.y - pointerStart.y);
        if (dist < 5) {
          const hits = Matter.Query.point(rollBodies, pos);
          const hitBody = hits[0];
          if (hitBody) {
            const meta = bodyMetaMap.get(hitBody.id);
            if (meta) {
              playSoundRef.current("pop");
              onSelectSkuRef.current?.(meta.sku.id);
            }
          }
        }
      }
      pointerStart = null;
    };

    const handlePointerCancel = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        mouse.button = -1;
      }
      pointerStart = null;
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerCancel);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextWidth = Math.max(Math.round(entry.contentRect.width), 300);
      if (Math.abs(nextWidth - stageWidth) < 2) return;

      stageWidth = nextWidth;
      syncCanvasSize(stageWidth);
      mouse.pixelRatio = dpr;

      Matter.Composite.remove(engine.world, walls);
      walls = makeWalls(stageWidth);
      Matter.Composite.add(engine.world, walls);

      for (const body of rollBodies) {
        const meta = bodyMetaMap.get(body.id);
        const r = meta?.radius ?? 36;
        const clampedX = Math.min(Math.max(body.position.x, r + 8), stageWidth - r - 8);
        const clampedY = Math.min(Math.max(body.position.y, r + 4), STAGE_HEIGHT - r - 4);
        Matter.Body.setPosition(body, { x: clampedX, y: clampedY });
      }

      isSettled = false;
      tickCount = 0;
      settledTicks = 0;
      if (isInViewRef.current) {
        startSimulation();
      } else {
        renderFrame();
      }
    });

    resizeObserver.observe(container);
    renderFrame();
    if (isInViewRef.current) {
      startSimulation();
    }

    return () => {
      disposed = true;
      pauseSimRef.current = null;
      resumeSimRef.current = null;
      stopSimulation();
      resizeObserver.disconnect();
      Matter.Events.off(engine, "afterUpdate", handleAfterUpdate);
      Matter.Events.off(mouseConstraint, "startdrag", handleStartDrag);
      Matter.Events.off(mouseConstraint, "enddrag", handleEndDrag);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerCancel);
      if (mouse.mousemove) {
        mouse.element.removeEventListener("mousemove", mouse.mousemove);
      }
      if (mouse.mousedown) {
        mouse.element.removeEventListener("mousedown", mouse.mousedown);
      }
      if (mouse.mouseup) {
        mouse.element.removeEventListener("mouseup", mouse.mouseup);
      }
      Matter.Mouse.clearSourceEvents(mouse);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, [hasEnteredView, items, preferencesHydrated, reducedMotion]);

  if (!preferencesHydrated || reducedMotion) {
    return (
      <div
        ref={containerRef}
        style={{ touchAction: "pan-y" }}
        className={
          className
            ? `relative h-[220px] w-full overflow-hidden flex items-center justify-center gap-3 sm:gap-6 px-4 ${className}`
            : "relative h-[220px] w-full overflow-hidden flex items-center justify-center gap-3 sm:gap-6 px-4"
        }
      >
        {items.map((sku, idx) => (
          <button
            key={sku.id}
            type="button"
            onClick={() => {
              playTactileSound("pop");
              onSelectSku?.(sku.id);
            }}
            aria-label={`Explore ${sku.tabLabel}`}
            style={{
              transform: `rotate(${(idx % 2 === 0 ? -1 : 1) * (4 + idx * 2)}deg)`,
            }}
            className="group relative flex flex-col items-center rounded-full p-1 transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7D131]"
          >
            <svg
              viewBox="0 0 88 88"
              aria-hidden="true"
              focusable="false"
              className="h-16 w-16 sm:h-20 sm:w-20 drop-shadow-[2px_3px_0_#241612]"
            >
              <circle
                cx="44"
                cy="44"
                r="38"
                fill={sku.accentColor}
                stroke={PALETTE.inkKraft}
                strokeWidth="3"
              />
              <circle
                cx="44"
                cy="44"
                r="17"
                fill={sku.coreColor}
                stroke={PALETTE.inkKraft}
                strokeWidth="2.5"
              />
              <circle
                cx="44"
                cy="44"
                r="9.5"
                fill={PALETTE.bgPlum}
                stroke={PALETTE.inkKraft}
                strokeWidth="2"
              />
            </svg>
            <span
              style={{
                backgroundColor: PALETTE.inkCream,
                color: PALETTE.inkKraft,
              }}
              className="mt-1.5 rounded-full border-2 border-[#241612] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
            >
              {sku.tabLabel}
            </span>
          </button>
        ))}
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
