"use client";

import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { PALETTE, SKUS } from "@/config/brand";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import type { SkuItem } from "@/types/brand";
import type { HeroTapeSceneProps } from "@/types/components";

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl2 = canvas.getContext("webgl2");
    if (gl2) return true;
    const gl1 =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    return Boolean(gl1);
  } catch {
    return false;
  }
}

function computeScrollProgress(
  scrollTargetRef?: RefObject<HTMLElement | null>
): number {
  if (typeof window === "undefined") return 0;
  const target = scrollTargetRef?.current;
  if (target) {
    const rect = target.getBoundingClientRect();
    const total = Math.max(rect.height * 0.85, 320);
    const raw = -rect.top / total;
    return Math.min(1, Math.max(0, raw));
  }
  return Math.min(1, Math.max(0, window.scrollY / 600));
}

function createOuterRimTexture(sku: SkuItem): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = sku.accentColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Crisp top & bottom ink borders
  ctx.fillStyle = PALETTE.inkKraft;
  ctx.fillRect(0, 0, canvas.width, 16);
  ctx.fillRect(0, canvas.height - 16, canvas.width, 16);

  // Subtle decorative hairline
  ctx.fillStyle = "rgba(36, 22, 18, 0.14)";
  ctx.fillRect(0, 34, canvas.width, 3);
  ctx.fillRect(0, canvas.height - 37, canvas.width, 3);

  // Repeating rim text
  const label = `${sku.rimText} `;
  ctx.fillStyle = PALETTE.inkKraft;
  ctx.font = "900 44px Impact, 'Arial Narrow', sans-serif";
  ctx.textBaseline = "middle";

  let x = 24;
  const y = canvas.height / 2 + 2;
  const textWidth = Math.max(ctx.measureText(label).width, 120);
  while (x < canvas.width + textWidth) {
    ctx.fillText(label, x, y);
    x += textWidth + 28;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.repeat.set(2, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createCardboardCoreTexture(coreColor: string): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = coreColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Spiral cardboard seam lines
  ctx.strokeStyle = "rgba(36, 22, 18, 0.24)";
  ctx.lineWidth = 4;
  for (let i = -256; i < canvas.width + 256; i += 96) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, canvas.height);
    ctx.stroke();
  }

  // Interior stamp
  ctx.fillStyle = "rgba(36, 22, 18, 0.65)";
  ctx.font = "800 22px sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText("BOBINE & FILS • 76MM", 28, canvas.height / 2);
  ctx.fillText("BOBINE & FILS • 76MM", 290, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createEndCapTexture(sku: SkuItem): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2;
  const innerR = maxR * (0.68 / 1.35);

  ctx.fillStyle = sku.accentColor;
  ctx.fillRect(0, 0, size, size);

  // Concentric tape layer rings between innerR and maxR
  for (let r = innerR + 6; r < maxR - 4; r += 8) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle =
      Math.floor(r) % 16 === 0
        ? "rgba(255, 247, 240, 0.25)"
        : "rgba(36, 22, 18, 0.14)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Crisp outer & inner ink borders
  ctx.beginPath();
  ctx.arc(cx, cy, maxR - 4, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.inkKraft;
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, innerR + 4, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.inkKraft;
  ctx.lineWidth = 7;
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

interface TapeRollMeshProps {
  sku: SkuItem;
  isVisible: boolean;
  reducedMotion: boolean;
  progressRef: RefObject<number>;
}

function TapeRollMesh({
  sku,
  isVisible,
  reducedMotion,
  progressRef,
}: TapeRollMeshProps) {
  const groupRef = useRef<THREE.Group | null>(null);

  const geometries = useMemo(() => {
    const outerWall = new THREE.CylinderGeometry(1.35, 1.35, 0.78, 64, 1, true);
    const innerCore = new THREE.CylinderGeometry(0.68, 0.68, 0.78, 48, 1, true);
    const endCap = new THREE.RingGeometry(0.68, 1.35, 64);
    return { outerWall, innerCore, endCap };
  }, []);

  useEffect(() => {
    return () => {
      geometries.outerWall.dispose();
      geometries.innerCore.dispose();
      geometries.endCap.dispose();
    };
  }, [geometries]);

  const textures = useMemo(() => {
    const outer = createOuterRimTexture(sku);
    const core = createCardboardCoreTexture(sku.coreColor);
    const cap = createEndCapTexture(sku);
    return { outer, core, cap };
  }, [sku]);

  useEffect(() => {
    return () => {
      textures.outer?.dispose();
      textures.core?.dispose();
      textures.cap?.dispose();
    };
  }, [textures]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group || !isVisible || reducedMotion) return;

    const progress = progressRef.current ?? 0;
    const targetPitch = progress * (Math.PI / 2);
    const targetY = -progress * 0.32 + Math.sin(state.clock.elapsedTime * 1.4) * 0.04;
    const targetZ = -progress * 0.45;

    const lerpFactor = Math.min(1, delta * 8);
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      targetPitch,
      lerpFactor
    );
    group.rotation.y += delta * 0.42;
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, lerpFactor);
    group.position.z = THREE.MathUtils.lerp(group.position.z, targetZ, lerpFactor);
  });

  return (
    <group ref={groupRef} rotation={[0, -0.35, 0.12]}>
      {/* Outer tape wall */}
      <mesh geometry={geometries.outerWall}>
        <meshStandardMaterial
          map={textures.outer}
          color={textures.outer ? "#ffffff" : sku.accentColor}
          roughness={0.42}
          metalness={0.05}
        />
      </mesh>

      {/* Inner cardboard core */}
      <mesh geometry={geometries.innerCore}>
        <meshStandardMaterial
          map={textures.core}
          color={textures.core ? "#ffffff" : sku.coreColor}
          roughness={0.85}
          metalness={0.02}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Top end cap */}
      <mesh
        geometry={geometries.endCap}
        position={[0, 0.39, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          map={textures.cap}
          color={textures.cap ? "#ffffff" : sku.accentColor}
          roughness={0.5}
          metalness={0.04}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Bottom end cap */}
      <mesh
        geometry={geometries.endCap}
        position={[0, -0.39, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          map={textures.cap}
          color={textures.cap ? "#ffffff" : sku.accentColor}
          roughness={0.5}
          metalness={0.04}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function StaticHeroTapeSvg({ sku }: { sku: SkuItem }) {
  return (
    <svg
      viewBox="0 0 360 360"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full drop-shadow-[4px_6px_0_#241612]"
    >
      {/* 3D depth rim */}
      <ellipse
        cx="180"
        cy="202"
        rx="126"
        ry="104"
        fill={sku.accentColor}
        stroke={PALETTE.inkKraft}
        strokeWidth="5"
      />
      {/* Top face */}
      <ellipse
        cx="180"
        cy="166"
        rx="126"
        ry="104"
        fill={sku.accentColor}
        stroke={PALETTE.inkKraft}
        strokeWidth="5"
      />
      {/* Concentric tape grooves */}
      <ellipse
        cx="180"
        cy="166"
        rx="106"
        ry="86"
        fill="none"
        stroke="rgba(36, 22, 18, 0.16)"
        strokeWidth="2"
      />
      <ellipse
        cx="180"
        cy="166"
        rx="86"
        ry="68"
        fill="none"
        stroke="rgba(255, 247, 240, 0.35)"
        strokeWidth="2"
      />
      {/* Cardboard core */}
      <ellipse
        cx="180"
        cy="166"
        rx="58"
        ry="46"
        fill={sku.coreColor}
        stroke={PALETTE.inkKraft}
        strokeWidth="4.5"
      />
      {/* Hollow center */}
      <ellipse
        cx="180"
        cy="173"
        rx="44"
        ry="33"
        fill={PALETTE.bgPink}
        stroke={PALETTE.inkKraft}
        strokeWidth="4"
      />
      {/* Tab tail */}
      <path
        d="M 272 222 L 326 248 L 306 286 L 244 256 Z"
        fill={sku.accentColor}
        stroke={PALETTE.inkKraft}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroTapeScene({
  scrollTargetRef,
  activeSku,
  className,
}: HeroTapeSceneProps) {
  const { reducedMotion, preferencesHydrated } = useMotionPreferences();
  const sku = activeSku ?? SKUS[0];

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const stripRef = useRef<SVGSVGElement | null>(null);
  const progressRef = useRef(0);

  const [isVisible, setIsVisible] = useState(true);
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglSupported(detectWebGLSupport());
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsVisible(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.05 }
    );

    observer.observe(wrapper);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const syncScroll = () => {
      const progress = reducedMotion ? 0 : computeScrollProgress(scrollTargetRef);
      progressRef.current = progress;

      if (stripRef.current) {
        const extraLength = Math.round(progress * 88);
        stripRef.current.style.height = `${76 + extraLength}px`;
        stripRef.current.style.opacity = `${0.82 + progress * 0.16}`;
      }
    };

    syncScroll();
    if (reducedMotion) return;

    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncScroll);
    };
  }, [reducedMotion, scrollTargetRef]);

  const shouldUseWebGL =
    preferencesHydrated && !reducedMotion && webglSupported === true;

  const fallbackElement = <StaticHeroTapeSvg sku={sku} />;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={
        className
          ? `relative w-full max-w-[360px] aspect-square mx-auto select-none ${className}`
          : "relative w-full max-w-[360px] aspect-square mx-auto select-none"
      }
    >
      <div className="relative z-10 h-full w-full">
        {shouldUseWebGL ? (
          <WebGLErrorBoundary fallback={fallbackElement}>
            <Canvas
              dpr={[1, 1.75]}
              frameloop={isVisible && !reducedMotion ? "always" : "demand"}
              gl={{ antialias: true, alpha: true }}
              camera={{ position: [0, 0.3, 4.1], fov: 36 }}
              className="h-full w-full"
            >
              <ambientLight intensity={1.05} />
              <directionalLight position={[4, 6, 5]} intensity={1.55} />
              <directionalLight position={[-4, -2, 3]} intensity={0.45} />
              <TapeRollMesh
                sku={sku}
                isVisible={isVisible}
                reducedMotion={reducedMotion}
                progressRef={progressRef}
              />
            </Canvas>
          </WebGLErrorBoundary>
        ) : (
          fallbackElement
        )}
      </div>

      {/* Synced unspooling translucent tape strip extending toward Section 2 */}
      <svg
        ref={stripRef}
        viewBox="0 0 64 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        style={{ height: "76px", opacity: 0.85 }}
        className="pointer-events-none absolute left-1/2 -bottom-10 z-0 w-12 -translate-x-1/2 transition-[opacity] duration-150"
      >
        <path
          d="M 6 0 L 58 0 L 55 144 L 44 156 L 32 146 L 20 158 L 8 144 Z"
          fill="rgba(243, 231, 201, 0.78)"
          stroke="rgba(36, 22, 18, 0.28)"
          strokeWidth="2"
        />
        <line
          x1="14"
          y1="0"
          x2="14"
          y2="142"
          stroke="rgba(255, 247, 240, 0.55)"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
}

export default HeroTapeScene;
