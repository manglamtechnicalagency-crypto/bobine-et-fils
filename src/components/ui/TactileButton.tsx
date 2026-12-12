"use client";

import type { CSSProperties, MouseEvent } from "react";
import { PALETTE } from "@/config/brand";
import type {
  SharedTactileButtonProps,
  TactileAsAnchorProps,
  TactileAsButtonProps,
  TactileButtonProps,
  TactileButtonSize,
  TactileButtonVariant,
  TornStickerSerration,
} from "@/types/components";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";

export type {
  TactileButtonProps,
  TactileButtonSize,
  TactileButtonVariant,
  TornStickerSerration,
};

type PillButtonVariant = Exclude<TactileButtonVariant, "torn-sticker">;

const VARIANT_STYLES: Record<
  PillButtonVariant,
  { bg: string; ink: string; focusRing: string }
> = {
  yellow: {
    bg: PALETTE.accentYellow,
    ink: PALETTE.inkKraft,
    focusRing: "focus-visible:outline-[#3B122B]",
  },
  plum: {
    bg: PALETTE.bgPlum,
    ink: PALETTE.inkCream,
    focusRing: "focus-visible:outline-[#F7D131]",
  },
  cream: {
    bg: PALETTE.inkCream,
    ink: PALETTE.inkKraft,
    focusRing: "focus-visible:outline-[#3B122B]",
  },
  lime: {
    bg: PALETTE.accentLime,
    ink: PALETTE.inkKraft,
    focusRing: "focus-visible:outline-[#3B122B]",
  },
  coral: {
    bg: PALETTE.accentCoral,
    ink: PALETTE.inkKraft,
    focusRing: "focus-visible:outline-[#3B122B]",
  },
};

const SIZE_STYLES: Record<TactileButtonSize, string> = {
  sm: "min-h-[38px] px-4 py-1.5 text-xs",
  md: "min-h-[44px] px-5 py-2.5 text-sm",
  lg: "min-h-[48px] px-7 py-3 text-base",
};

const TORN_SIZE_STYLES: Record<TactileButtonSize, string> = {
  sm: "min-h-[38px] px-4 py-1.5 text-xs",
  md: "min-h-[44px] px-5 py-2 text-xs sm:text-sm",
  lg: "min-h-[48px] px-7 py-3 text-sm sm:text-base",
};

const STICKER_DROP_SHADOW =
  "drop-shadow(0 1px 0 rgba(74, 15, 61, 0.22)) drop-shadow(0 -1px 0 rgba(74, 15, 61, 0.22)) drop-shadow(1px 0 0 rgba(74, 15, 61, 0.22)) drop-shadow(-1px 0 0 rgba(74, 15, 61, 0.22)) drop-shadow(2px 3px 0 rgba(74, 15, 61, 0.22))";

export function TactileButton(props: TactileButtonProps) {
  const {
    children,
    variant = "yellow",
    size = "md",
    serration = "sides",
    tiltDeg = -2,
    soundKind = "tap",
    className = "",
    href,
    onClick,
    ...rest
  } = props;

  const { reducedMotion, playTactileSound } = useMotionPreferences();

  if (variant === "torn-sticker") {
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
        className={`${clipClass} ${TORN_SIZE_STYLES[size]} inline-flex items-center justify-center gap-1.5 font-body font-extrabold uppercase tracking-wider whitespace-nowrap`}
      >
        {children}
      </span>
    );

    if (typeof href === "string") {
      const { anchorRef, style, ...anchorProps } = rest as Omit<
        TactileAsAnchorProps,
        keyof SharedTactileButtonProps | "href" | "onClick"
      >;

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
          style={style ? { ...wrapperStyle, ...style } : wrapperStyle}
          className={wrapperClass}
          {...anchorProps}
        >
          {innerContent}
        </a>
      );
    }

    const {
      buttonRef,
      type = "button",
      style,
      ...otherButtonProps
    } = rest as Omit<
      TactileAsButtonProps,
      keyof SharedTactileButtonProps | "href" | "onClick"
    >;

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
        style={style ? { ...wrapperStyle, ...style } : wrapperStyle}
        className={`${wrapperClass} cursor-pointer disabled:cursor-not-allowed disabled:opacity-60`}
        {...otherButtonProps}
      >
        {innerContent}
      </button>
    );
  }

  const palette = VARIANT_STYLES[variant];
  const pillMotionClass = reducedMotion
    ? "transition-none"
    : "transition-transform duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_5px_0_#241612] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_2px_0_#241612]";
  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#241612] font-body font-extrabold tracking-tight shadow-[3px_4px_0_#241612] ${pillMotionClass} focus-visible:outline-2 focus-visible:outline-offset-2 ${palette.focusRing} ${SIZE_STYLES[size]} ${className}`;

  if (typeof href === "string") {
    const { anchorRef, style, ...anchorProps } = rest as Omit<
      TactileAsAnchorProps,
      keyof SharedTactileButtonProps | "href" | "onClick"
    >;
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
        style={{ backgroundColor: palette.bg, color: palette.ink, ...style }}
        className={baseClass}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const {
    buttonRef,
    type = "button",
    style,
    ...otherButtonProps
  } = rest as Omit<
    TactileAsButtonProps,
    keyof SharedTactileButtonProps | "href" | "onClick"
  >;

  const handleButtonClick = (event: MouseEvent<HTMLButtonElement>) => {
    playTactileSound(soundKind);
    (onClick as ((event: MouseEvent<HTMLButtonElement>) => void) | undefined)?.(
      event
    );
  };

  return (
    <button
      ref={buttonRef}
      type={type}
      onClick={handleButtonClick}
      style={{ backgroundColor: palette.bg, color: palette.ink, ...style }}
      className={`${baseClass} cursor-pointer disabled:cursor-not-allowed disabled:opacity-60`}
      {...otherButtonProps}
    >
      {children}
    </button>
  );
}
