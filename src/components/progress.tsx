import { View, styled, type GetProps } from "@tamagui/core";

export type ProgressTone = "primary" | "success" | "warning" | "danger" | "info";
export type ProgressScale = "sm" | "md" | "lg";

const ProgressTrack = styled(View, {
  name: "StarterProgress",
  width: "100%",
  borderRadius: "$full",
  backgroundColor: "$muted",
  overflow: "hidden",
  variants: {
    scale: {
      sm: {
        height: 4,
      },
      md: {
        height: 8,
      },
      lg: {
        height: 12,
      },
    },
  } as const,
  defaultVariants: {
    scale: "md",
  },
});

const ProgressIndicator = styled(View, {
  name: "StarterProgressIndicator",
  height: "100%",
  borderRadius: "$full",
  variants: {
    tone: {
      primary: {
        backgroundColor: "$primary",
      },
      success: {
        backgroundColor: "$success",
      },
      warning: {
        backgroundColor: "$warning",
      },
      danger: {
        backgroundColor: "$danger",
      },
      info: {
        backgroundColor: "$info",
      },
    },
  } as const,
  defaultVariants: {
    tone: "primary",
  },
});

export interface ProgressProps extends Omit<GetProps<typeof ProgressTrack>, "children"> {
  value: number;
  max?: number;
  tone?: ProgressTone;
  scale?: ProgressScale;
}

export function Progress({
  value,
  max = 100,
  tone = "primary",
  scale = "md",
  "aria-label": ariaLabel,
  ...rest
}: ProgressProps) {
  const safeMax = max > 0 ? max : 100;
  const clampedValue = Math.min(safeMax, Math.max(0, value));
  const percent = (clampedValue / safeMax) * 100;

  return (
    <ProgressTrack
      scale={scale}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clampedValue}
      {...rest}
    >
      <ProgressIndicator tone={tone} width={`${percent}%`} />
    </ProgressTrack>
  );
}
