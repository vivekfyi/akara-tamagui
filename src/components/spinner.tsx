import { View, isClient, isWeb, styled, useTheme, type GetProps } from "@tamagui/core";
import { useEffect } from "react";

export type SpinnerSize = "sm" | "md" | "lg";
export type SpinnerTone =
  | "primary"
  | "muted"
  | "danger"
  | "success"
  | "foreground"
  | "primaryForeground";

const SPIN_STYLE_ID = "akara-spinner-style";

function ensureSpinKeyframes() {
  if (!isWeb || !isClient || typeof document === "undefined") return;
  if (document.getElementById(SPIN_STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = SPIN_STYLE_ID;
  style.textContent = `
@keyframes akara-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.akara-spinner-spin {
  animation: akara-spin 0.75s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .akara-spinner-spin {
    animation-duration: 2.2s;
  }
}
`;
  document.head.appendChild(style);
}

const SpinnerRing = styled(View, {
  name: "StarterSpinner",
  borderRadius: "$full",
  borderStyle: "solid",
  borderColor: "$borderColor",
  flexShrink: 0,
  variants: {
    controlSize: {
      sm: {
        width: 14,
        height: 14,
        borderWidth: 2,
      },
      md: {
        width: 20,
        height: 20,
        borderWidth: 2.5,
      },
      lg: {
        width: 28,
        height: 28,
        borderWidth: 3,
      },
    },
    tone: {
      primary: {
        borderTopColor: "$primary",
      },
      muted: {
        borderTopColor: "$mutedForeground",
      },
      danger: {
        borderTopColor: "$danger",
      },
      success: {
        borderTopColor: "$success",
      },
      foreground: {
        borderTopColor: "$color",
      },
      primaryForeground: {
        borderColor: "rgba(255, 255, 255, 0.35)",
        borderTopColor: "$primaryForeground",
      },
    },
  } as const,
  defaultVariants: {
    controlSize: "md",
    tone: "primary",
  },
});

export interface SpinnerProps extends GetProps<typeof SpinnerRing> {
  controlSize?: SpinnerSize;
  tone?: SpinnerTone;
  "aria-label"?: string;
}

/**
 * Resolves a concrete theme color string for a `SpinnerTone` (used by
 * `NativeSpinner` so `src/native.tsx` never imports `@tamagui/core`).
 */
export function useSpinnerColor(
  tone: SpinnerTone = "primary",
  override?: string,
): string | undefined {
  const theme = useTheme();
  if (override) return override;
  switch (tone) {
    case "muted":
      return theme.mutedForeground?.val;
    case "danger":
      return theme.danger?.val;
    case "success":
      return theme.success?.val;
    case "foreground":
      return theme.color?.val;
    case "primaryForeground":
      return theme.primaryForeground?.val;
    default:
      return theme.primary?.val;
  }
}

/**
 * Accessible loading indicator using a CSS-animated ring on web. On native,
 * prefer `NativeSpinner` from `akara-tamagui/native` for the OS ActivityIndicator.
 */
export function Spinner({
  controlSize = "md",
  tone = "primary",
  "aria-label": ariaLabel = "Loading",
  className,
  ...rest
}: SpinnerProps) {
  useEffect(() => {
    ensureSpinKeyframes();
  }, []);

  const webClassName = isWeb
    ? ["akara-spinner-spin", className].filter(Boolean).join(" ")
    : className;

  return (
    <SpinnerRing
      controlSize={controlSize}
      tone={tone}
      role="status"
      aria-label={ariaLabel}
      {...(isWeb ? { className: webClassName } : null)}
      {...rest}
    />
  );
}
