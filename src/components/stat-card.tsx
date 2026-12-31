import type { ReactNode } from "react";
import { Badge } from "./badge";
import { CardSurface, type CardSurfaceProps } from "./card";
import { XStack, YStack } from "./layout";
import { Text } from "./text";

export type StatCardDeltaTone = "neutral" | "positive" | "negative";

export interface StatCardProps extends Omit<CardSurfaceProps, "children"> {
  label: ReactNode;
  value: ReactNode;
  /** Optional delta readout rendered as a semantic pill (e.g. "+12.4%"). */
  delta?: ReactNode;
  deltaTone?: StatCardDeltaTone;
  /** Optional supporting footnote below the value. */
  hint?: ReactNode;
  /** Optional trailing icon node aligned with the label. */
  icon?: ReactNode;
}

const deltaToneMap = {
  neutral: "neutral",
  positive: "success",
  negative: "danger",
} as const;

/**
 * Compact KPI summary card built on `CardSurface` for dashboards and analytics.
 */
export function StatCard({
  label,
  value,
  delta,
  deltaTone = "neutral",
  hint,
  icon,
  variant = "default",
  gap = "$2",
  ...rest
}: StatCardProps) {
  return (
    <CardSurface variant={variant} gap={gap} {...rest}>
      <XStack alignItems="center" justifyContent="space-between" gap="$2">
        {typeof label === "string" || typeof label === "number" ? (
          <Text variant="label" tone="muted" numberOfLines={1} flex={1}>
            {label}
          </Text>
        ) : (
          label
        )}
        {icon}
      </XStack>

      <XStack alignItems="baseline" flexWrap="wrap" gap="$2">
        {typeof value === "string" || typeof value === "number" ? (
          <Text variant="title" fontWeight="700">
            {value}
          </Text>
        ) : (
          value
        )}
        {delta !== undefined && delta !== null && (
          <Badge controlSize="sm" tone={deltaToneMap[deltaTone]}>
            {delta}
          </Badge>
        )}
      </XStack>

      {hint !== undefined &&
        hint !== null &&
        (typeof hint === "string" || typeof hint === "number" ? (
          <YStack>
            <Text variant="caption" tone="muted">
              {hint}
            </Text>
          </YStack>
        ) : (
          hint
        ))}
    </CardSurface>
  );
}
