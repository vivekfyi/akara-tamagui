import { View, isClient, isWeb, styled, type GetProps } from "@tamagui/core";
import { useEffect } from "react";

const PULSE_STYLE_ID = "akara-skeleton-pulse-style";
const PULSE_CLASS_NAME = "akara-skeleton-pulse";

function ensurePulseKeyframes() {
  if (!isWeb || !isClient || typeof document === "undefined") return;
  if (document.getElementById(PULSE_STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = PULSE_STYLE_ID;
  style.textContent = `
@keyframes akara-skeleton-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}
.${PULSE_CLASS_NAME} {
  animation: akara-skeleton-pulse 1.5s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .${PULSE_CLASS_NAME} {
    animation: none;
  }
}
`;
  document.head.appendChild(style);
}

const SkeletonFrame = styled(View, {
  name: "StarterSkeleton",
  backgroundColor: "$muted",
  borderRadius: "$2",
  overflow: "hidden",
  "aria-hidden": true,
  variants: {
    variant: {
      rect: {
        borderRadius: "$3",
        height: 48,
        width: "100%",
      },
      text: {
        borderRadius: "$1",
        height: 16,
        width: "100%",
      },
      circle: {
        borderRadius: "$full",
        width: 40,
        height: 40,
      },
    },
  } as const,
  defaultVariants: {
    variant: "rect",
  },
});

export interface SkeletonProps extends GetProps<typeof SkeletonFrame> {
  /** Enables a reduced-motion-aware pulse animation. */
  animated?: boolean;
}

/**
 * Loading placeholder block. On native iOS/Android, use `NativeSkeleton`
 * from `akara-tamagui/native` for an `Animated.loop` pulse respecting
 * `AccessibilityInfo.isReduceMotionEnabled()`.
 */
export function Skeleton({
  animated = false,
  className,
  ...rest
}: SkeletonProps) {
  useEffect(() => {
    if (animated) {
      ensurePulseKeyframes();
    }
  }, [animated]);

  const resolvedClassName =
    animated && isWeb
      ? [className, PULSE_CLASS_NAME].filter(Boolean).join(" ")
      : className;

  return <SkeletonFrame className={resolvedClassName} {...rest} />;
}
