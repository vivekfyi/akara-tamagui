import { View, styled, type GetProps } from "@tamagui/core";
import { XStack, YStack } from "./layout";
import { Text } from "./text";

export type ProgressTone = "primary" | "success" | "warning" | "danger" | "info";
export type ProgressScale = "sm" | "md" | "lg";
export type ProgressLabelPosition = "top" | "inline";

const ProgressTrack = styled(View, {
  name: "StarterProgress",
  width: "100%",
  borderRadius: "$full",
  backgroundColor: "$muted",
  overflow: "hidden",
  variants: {
    controlSize: {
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
    controlSize: "md",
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

export interface ProgressProps
  extends Omit<GetProps<typeof ProgressTrack>, "children"> {
  value: number;
  max?: number;
  tone?: ProgressTone;
  controlSize?: ProgressScale;
  /** Displays a formatted percentage readout alongside the bar. */
  showLabel?: boolean;
  /** Placement of the percentage label when `showLabel` is true. */
  labelPosition?: ProgressLabelPosition;
  /** Optional custom formatter for the percentage label. */
  formatLabel?: (value: number, max: number, percent: number) => string;
}

export function Progress({
  value,
  max = 100,
  tone = "primary",
  controlSize = "md",
  showLabel = false,
  labelPosition = "inline",
  formatLabel = (_value, _max, percent) => `${Math.round(percent)}%`,
  "aria-label": ariaLabel,
  ...rest
}: ProgressProps) {
  const safeMax = max > 0 ? max : 100;
  const clampedValue = Math.min(safeMax, Math.max(0, value));
  const percent = (clampedValue / safeMax) * 100;

  const track = (
    <ProgressTrack
      controlSize={controlSize}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clampedValue}
      flex={showLabel && labelPosition === "inline" ? 1 : undefined}
      {...rest}
    >
      <ProgressIndicator tone={tone} width={`${percent}%`} />
    </ProgressTrack>
  );

  if (!showLabel) {
    return track;
  }

  const labelText = (
    <Text variant="caption" tone="muted" fontWeight="600" minWidth={34} textAlign="right">
      {formatLabel(clampedValue, safeMax, percent)}
    </Text>
  );

  if (labelPosition === "top") {
    return (
      <YStack width="100%" gap="$1">
        <XStack justifyContent="space-between" alignItems="center" gap="$2">
          {ariaLabel ? (
            <Text variant="caption" tone="muted">
              {ariaLabel}
            </Text>
          ) : (
            <View />
          )}
          {labelText}
        </XStack>
        {track}
      </YStack>
    );
  }

  return (
    <XStack width="100%" alignItems="center" gap="$2">
      {track}
      {labelText}
    </XStack>
  );
}
