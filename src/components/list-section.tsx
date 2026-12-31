import type { GetProps } from "@tamagui/core";
import { Children, Fragment, isValidElement, type ReactNode } from "react";
import { CardSurface } from "./card";
import { Separator, YStack } from "./layout";
import { Text } from "./text";

export interface ListSectionProps extends Omit<GetProps<typeof YStack>, "children"> {
  /** Optional uppercase/label header rendered above the grouped card. */
  title?: ReactNode;
  /** Optional helper text rendered below the grouped card. */
  footer?: ReactNode;
  /** Show horizontal separators between consecutive items. Defaults to `true`. */
  dividers?: boolean;
  /** CardSurface variant for the grouped container. */
  variant?: GetProps<typeof CardSurface>["variant"];
  children: ReactNode;
}

/**
 * Grouped settings/menu container wrapping `ListItem` (or any row) inside a
 * rounded `CardSurface` with automatic dividers between items.
 */
export function ListSection({
  title,
  footer,
  dividers = true,
  variant = "default",
  gap = "$2",
  children,
  ...rest
}: ListSectionProps) {
  const items = Children.toArray(children);

  return (
    <YStack width="100%" gap={gap} {...rest}>
      {title !== undefined &&
        title !== null &&
        (typeof title === "string" || typeof title === "number" ? (
          <Text
            variant="label"
            tone="muted"
            paddingHorizontal="$1"
          >
            {title}
          </Text>
        ) : (
          title
        ))}
      <CardSurface variant={variant} paddingPreset="none" overflow="hidden">
        {items.map((item, index) => (
          <Fragment key={isValidElement(item) && item.key != null ? item.key : index}>
            {dividers && index > 0 && <Separator />}
            {item}
          </Fragment>
        ))}
      </CardSurface>
      {footer !== undefined &&
        footer !== null &&
        (typeof footer === "string" || typeof footer === "number" ? (
          <Text variant="caption" tone="muted" paddingHorizontal="$1">
            {footer}
          </Text>
        ) : (
          footer
        ))}
    </YStack>
  );
}
