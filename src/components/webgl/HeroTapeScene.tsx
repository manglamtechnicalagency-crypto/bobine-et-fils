"use client";

import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { PALETTE, SKUS } from "@/config/brand";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";
import { HeroTapeFallback } from "@/components/ui/HeroTapeFallback";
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

  // Subtle wound-film specular band & lower shading
  const sheen = ctx.createLinearGradient(0, 0, 0, canvas.height);
  sheen.addColorStop(0, "rgba(255, 255, 255, 0.22)");
  sheen.addColorStop(0.28, "rgba(255, 255, 255, 0.08)");
  sheen.addColorStop(0.75, "rgba(36, 16, 30, 0.04)");
  sheen.addColorStop(1, "rgba(36, 16, 30, 0.14)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Fine horizontal tape-film micro-striations
  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  for (let y = 26; y < canvas.height - 26; y += 18) {
    ctx.fillRect(0, y, canvas.width, 1.5);
  }

  // Crisp top & bottom ink borders
  ctx.fillStyle = PALETTE.inkKraft;
  ctx.fillRect(0, 0, canvas.width, 14);
  ctx.fillRect(0, canvas.height - 14, canvas.width, 14);

  // Subtle decorative hairline grooves
  ctx.fillStyle = "rgba(36, 16, 30, 0.18)";
  ctx.fillRect(0, 32, canvas.width, 2.5);
  ctx.fillRect(0, canvas.height - 34.5, canvas.width, 2.5);

  // Repeating rim text
  const label = `${sku.rimText} `;
  ctx.fillStyle = sku.badgeInk || PALETTE.inkKraft;
  ctx.font = "900 42px Impact, 'Arial Narrow', sans-serif";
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

function createCardboardCoreTexture(sku: SkuItem): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const coreColor = sku.coreColor || "#C8A27A";
  ctx.fillStyle = coreColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Spiral cardboard seam lines
  ctx.strokeStyle = "rgba(36, 16, 30, 0.22)";
  ctx.lineWidth = 4;
  for (let i = -256; i < canvas.width + 256; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, canvas.height);
    ctx.stroke();
  }

  // Inner cream paper liner band housing BOBINE & FILS + SKU stamp
  ctx.fillStyle = "#FBF8F3";
  ctx.fillRect(0, 44, canvas.width, canvas.height - 88);
  ctx.fillStyle = "rgba(36, 16, 30, 0.22)";
  ctx.fillRect(0, 44, canvas.width, 3);
  ctx.fillRect(0, canvas.height - 47, canvas.width, 3);

  const drawCoreStamp = (cx: number) => {
    // Mini BOBINE + & FILS two-part badge
    ctx.save();
    ctx.translate(cx - 88, canvas.height / 2 - 22);
    ctx.rotate(-0.06);
    ctx.fillStyle = PALETTE.bgPlum;
    ctx.fillRect(-48, -14, 96, 28);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 19px Impact, 'Arial Narrow', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("BOBINE", 0, 1);
    ctx.restore();

    ctx.save();
    ctx.translate(cx - 42, canvas.height / 2 - 4);
    ctx.rotate(0.035);
    ctx.fillStyle = PALETTE.stickerTangerine;
    ctx.fillRect(-30, -10, 60, 20);
    ctx.strokeStyle = PALETTE.bgPlumDeep;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-30, -10, 60, 20);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 12px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("& FILS", 0, 0.5);
    ctx.restore();

    // Bold condensed SKU name + core spec stamp
    ctx.fillStyle = PALETTE.inkKraft;
    ctx.font = "900 32px Impact, 'Arial Narrow', sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(sku.name, cx + 10, canvas.height / 2 - 4);

    ctx.fillStyle = PALETTE.bgPlumDeep;
    ctx.font = "800 18px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(sku.coreSpec, cx + 10, canvas.height / 2 + 24);
  };

  drawCoreStamp(256);
  drawCoreStamp(768);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  // Flip horizontal U so inside back-wall text reads left-to-right from camera
  texture.repeat.set(-1.5, 1);
  texture.offset.set(1, 0);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createEndCapTexture(sku: SkuItem): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 1024;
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

  // Concentric tightly wound tape layer rings between innerR and maxR
  let ringIdx = 0;
  for (let r = innerR + 14; r < maxR - 6; r += 11) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle =
      ringIdx % 2 === 0
        ? "rgba(255, 255, 255, 0.28)"
        : "rgba(36, 16, 30, 0.14)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ringIdx += 1;
  }

  // Subtle top-left specular highlight arc & bottom-right soft shade
  ctx.beginPath();
  ctx.arc(cx, cy, (innerR + maxR) * 0.52, Math.PI * 1.1, Math.PI * 1.62);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
  ctx.lineWidth = 22;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, (innerR + maxR) * 0.52, Math.PI * 0.1, Math.PI * 0.58);
  ctx.strokeStyle = "rgba(36, 16, 30, 0.1)";
  ctx.lineWidth = 20;
  ctx.stroke();

  // Inner kraft cardboard core bevel rim
  ctx.beginPath();
  ctx.arc(cx, cy, innerR + 12, 0, Math.PI * 2);
  ctx.strokeStyle = sku.coreColor || "#C8A27A";
  ctx.lineWidth = 22;
  ctx.stroke();

  // Crisp outer & inner ink borders
  ctx.beginPath();
  ctx.arc(cx, cy, maxR - 5, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.inkKraft;
  ctx.lineWidth = 10;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, innerR + 22, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(36, 16, 30, 0.45)";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, innerR + 4, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.inkKraft;
  ctx.lineWidth = 8;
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
    const core = createCardboardCoreTexture(sku);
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
    const targetY =
      -progress * 0.32 + Math.sin(state.clock.elapsedTime * 1.4) * 0.04;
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
          roughness={0.48}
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
          roughness={0.48}
          metalness={0.04}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

const emptySubscribe = () => () => {};
let cachedWebGLSupport: boolean | null = null;

function getWebGLSupportSnapshot(): boolean {
  if (cachedWebGLSupport === null) {
    cachedWebGLSupport = detectWebGLSupport();
  }
  return cachedWebGLSupport;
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
  const webglSupported = useSyncExternalStore(
    emptySubscribe,
    getWebGLSupportSnapshot,
    () => false
  );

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

  const fallbackElement = <HeroTapeFallback activeSku={sku} />;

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
      {shouldUseWebGL ? (
        <WebGLErrorBoundary fallback={fallbackElement}>
          <div className="relative z-10 h-full w-full">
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
              fill={PALETTE.tapeTranslucent}
              stroke="rgba(36, 16, 30, 0.28)"
              strokeWidth="2"
            />
            <line
              x1="14"
              y1="0"
              x2="14"
              y2="142"
              stroke="rgba(255, 255, 255, 0.55)"
              strokeWidth="3"
            />
          </svg>
        </WebGLErrorBoundary>
      ) : (
        fallbackElement
      )}
    </div>
  );
}

export default HeroTapeScene;
