"use client";

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  CSSProperties,
  MouseEvent,
} from "react";
import { PALETTE } from "@/config/brand";
import type {
  SharedTornStickerProps,
  TornStickerButtonProps,
  TornStickerSize,
} from "@/types/components";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";

const SIZE_CLASSES: Record<TornStickerSize, string> = {
  sm: "min-h-[38px] px-4 py-1.5 text-xs",
  md: "min-h-[44px] px-5 py-2 text-xs sm:text-sm",
  lg: "min-h-[48px] px-7 py-3 text-sm sm:text-base",
};

const STICKER_DROP_SHADOW =
  "drop-shadow(0 1px 0 rgba(74, 15, 61, 0.2)) drop-shadow(0 -1px 0 rgba(74, 15, 61, 0.2)) drop-shadow(1px 0 0 rgba(74, 15, 61, 0.2)) drop-shadow(-1px 0 0 rgba(74, 15, 61, 0.2)) drop-shadow(2px 3px 0 rgba(74, 15, 61, 0.22))";

export function TornStickerButton(props: TornStickerButtonProps) {
  const {
    children,
    serration = "sides",
    tiltDeg = -2,
    soundKind = "tap",
    size = "md",
    className = "",
    href,
    onClick,
    ...rest
  } = props;

  const { reducedMotion, playTactileSound } = useMotionPreferences();

  const clipClass =
    serration === "bottom"
      ? "tape-sticker-serrated-bottom"
      : "tape-sticker-serrated-sides";

  const motionClass = reducedMotion
    ? "[transform:rotate(var(--sticker-tilt,-2deg))] transition-none"
    : "[transform:rotate(var(--sticker-tilt,-2deg))] transition-transform duration-150 hover:[transform:rotate(0deg)_translateY(-2px)] active:[transform:rotate(0deg)_translateY(1px)]";

  const wrapperClass = `group inline-flex items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A0F3D] ${motionClass} ${className}`;

  const wrapperStyle: CSSProperties & { "--sticker-tilt": string } = {
    "--sticker-tilt": `${tiltDeg}deg`,
    filter: STICKER_DROP_SHADOW,
  };

  const innerContent = (
    <span
      style={{
        backgroundColor: "#FFFFFF",
        color: PALETTE.bgPlumDeep,
      }}
      className={`${clipClass} ${SIZE_CLASSES[size]} inline-flex items-center justify-center gap-1.5 font-body font-extrabold uppercase tracking-wider whitespace-nowrap`}
    >
      {children}
    </span>
  );

  if (typeof href === "string") {
    const { anchorRef, ...anchorProps } = rest as Omit<
      AnchorHTMLAttributes<HTMLAnchorElement>,
      keyof SharedTornStickerProps
    > & { anchorRef?: React.Ref<HTMLAnchorElement> };

    const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>) => {
      playTactileSound(soundKind);
      (
        onClick as ((event: MouseEvent<HTMLAnchorElement>) => void) | undefined
      )?.(event);
    };

    return (
      <a
        ref={anchorRef}
        href={href}
        onClick={handleAnchorClick}
        style={wrapperStyle}
        className={wrapperClass}
        {...anchorProps}
      >
        {innerContent}
      </a>
    );
  }

  const { buttonRef, type = "button", ...otherButtonProps } = rest as Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof SharedTornStickerProps
  > & { buttonRef?: React.Ref<HTMLButtonElement> };

  const handleButtonClick = (event: MouseEvent<HTMLButtonElement>) => {
    playTactileSound(soundKind);
    (
      onClick as ((event: MouseEvent<HTMLButtonElement>) => void) | undefined
    )?.(event);
  };

  return (
    <button
      ref={buttonRef}
      type={type}
      onClick={handleButtonClick}
      style={wrapperStyle}
      className={`${wrapperClass} cursor-pointer disabled:cursor-not-allowed disabled:opacity-60`}
      {...otherButtonProps}
    >
      {innerContent}
    </button>
  );
}
