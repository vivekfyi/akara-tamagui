import { styled, type GetProps } from "@tamagui/core";
import type { ReactNode } from "react";
import { XStack, YStack } from "./layout";
import { Text } from "./text";

const ListItemFrame = styled(XStack, {
  name: "StarterListItem",
  alignItems: "center",
  gap: "$3",
  minHeight: 48,
  backgroundColor: "transparent",
  borderRadius: "$3",
  variants: {
    paddingPreset: {
      sm: {
        paddingHorizontal: "$3",
        paddingVertical: "$2",
      },
      md: {
        paddingHorizontal: "$4",
        paddingVertical: "$3",
      },
      lg: {
        paddingHorizontal: "$5",
        paddingVertical: "$4",
      },
    },
    interactive: {
      true: {
        "$platform-web": {
          cursor: "pointer",
        },
        hoverStyle: {
          backgroundColor: "$muted",
        },
        pressStyle: {
          backgroundColor: "$mutedHover",
        },
        focusVisibleStyle: {
          outlineColor: "$focusRing",
          outlineStyle: "solid",
          outlineWidth: 2,
          outlineOffset: -2,
        },
      },
    },
    disabled: {
      true: {
        opacity: 0.5,
        pointerEvents: "none",
        "$platform-web": {
          cursor: "not-allowed",
        },
      },
    },
  } as const,
  defaultVariants: {
    paddingPreset: "md",
  },
});

export interface ListItemProps
  extends Omit<GetProps<typeof ListItemFrame>, "children" | "title"> {
  leading?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  trailing?: ReactNode;
  children?: ReactNode;
}

export function ListItem({
  leading,
  title,
  subtitle,
  trailing,
  children,
  interactive,
  onPress,
  role,
  tabIndex,
  disabled,
  ...rest
}: ListItemProps) {
  const isInteractive = interactive ?? Boolean(onPress);

  return (
    <ListItemFrame
      interactive={isInteractive}
      disabled={disabled}
      onPress={onPress}
      role={role ?? (isInteractive ? "button" : undefined)}
      tabIndex={tabIndex ?? (isInteractive && !disabled ? 0 : undefined)}
      {...rest}
    >
      {leading}
      <YStack flex={1} gap={2} minWidth={0}>
        {typeof title === "string" || typeof title === "number" ? (
          <Text variant="body" fontWeight="600" numberOfLines={1}>
            {title}
          </Text>
        ) : (
          title
        )}
        {subtitle !== undefined &&
          subtitle !== null &&
          (typeof subtitle === "string" || typeof subtitle === "number" ? (
            <Text variant="muted" numberOfLines={2}>
              {subtitle}
            </Text>
          ) : (
            subtitle
          ))}
        {children}
      </YStack>
      {trailing}
    </ListItemFrame>
  );
}
