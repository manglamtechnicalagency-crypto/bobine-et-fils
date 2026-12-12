"use client";

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import { PALETTE } from "@/config/brand";
import type { TactileSoundKind } from "@/types/brand";
import { useMotionPreferences } from "@/components/layout/MotionPreferencesProvider";

export type TactileButtonVariant = "yellow" | "plum" | "cream" | "lime" | "coral";
export type TactileButtonSize = "sm" | "md" | "lg";

interface SharedTactileProps {
  children: ReactNode;
  variant?: TactileButtonVariant;
  size?: TactileButtonSize;
  soundKind?: TactileSoundKind;
  className?: string;
}

type TactileAsButtonProps = SharedTactileProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedTactileProps> & {
    href?: undefined;
  };

type TactileAsAnchorProps = SharedTactileProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedTactileProps> & {
    href: string;
  };

export type TactileButtonProps = TactileAsButtonProps | TactileAsAnchorProps;

const VARIANT_STYLES: Record<
  TactileButtonVariant,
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

export function TactileButton(props: TactileButtonProps) {
  const {
    children,
    variant = "yellow",
    size = "md",
    soundKind = "tap",
    className = "",
    href,
    onClick,
    ...rest
  } = props;

  const { playTactileSound } = useMotionPreferences();
  const palette = VARIANT_STYLES[variant];
  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#241612] font-body font-extrabold tracking-tight shadow-[3px_4px_0_#241612] transition-transform duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_5px_0_#241612] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_2px_0_#241612] focus-visible:outline-2 focus-visible:outline-offset-2 ${palette.focusRing} ${SIZE_STYLES[size]} ${className}`;

  if (typeof href === "string") {
    const anchorProps = rest as Omit<
      AnchorHTMLAttributes<HTMLAnchorElement>,
      keyof SharedTactileProps
    >;
    const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>) => {
      playTactileSound(soundKind);
      (
        onClick as ((event: MouseEvent<HTMLAnchorElement>) => void) | undefined
      )?.(event);
    };

    return (
      <a
        href={href}
        onClick={handleAnchorClick}
        style={{ backgroundColor: palette.bg, color: palette.ink }}
        className={baseClass}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof SharedTactileProps
  >;
  const { type = "button", ...otherButtonProps } = buttonProps;

  const handleButtonClick = (event: MouseEvent<HTMLButtonElement>) => {
    playTactileSound(soundKind);
    (onClick as ((event: MouseEvent<HTMLButtonElement>) => void) | undefined)?.(
      event
    );
  };

  return (
    <button
      type={type}
      onClick={handleButtonClick}
      style={{ backgroundColor: palette.bg, color: palette.ink }}
      className={`${baseClass} cursor-pointer disabled:cursor-not-allowed disabled:opacity-60`}
      {...otherButtonProps}
    >
      {children}
    </button>
  );
}
