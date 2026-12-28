import { View, styled, type GetProps } from "@tamagui/core";
import type { ReactNode } from "react";
import { Text } from "./text";

export type BadgeTone =
  | "neutral"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "info";

export type BadgeScale = "sm" | "md";

const BadgeFrame = styled(View, {
  name: "StarterBadge",
  alignSelf: "flex-start",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "$full",
  gap: "$1",
  variants: {
    tone: {
      neutral: {
        backgroundColor: "$muted",
      },
      accent: {
        backgroundColor: "$accentSoft",
      },
      success: {
        backgroundColor: "$successSoft",
      },
      warning: {
        backgroundColor: "$warningSoft",
      },
      danger: {
        backgroundColor: "$dangerSoft",
      },
      info: {
        backgroundColor: "$infoSoft",
      },
    },
    scale: {
      sm: {
        paddingHorizontal: "$2",
        paddingVertical: 2,
      },
      md: {
        paddingHorizontal: "$3",
        paddingVertical: "$1",
      },
    },
  } as const,
  defaultVariants: {
    tone: "neutral",
    scale: "md",
  },
});

const badgeTextColorMap: Record<BadgeTone, string> = {
  neutral: "$mutedForeground",
  accent: "$accentInk",
  success: "$success",
  warning: "$warning",
  danger: "$danger",
  info: "$info",
};

export interface BadgeProps extends Omit<GetProps<typeof BadgeFrame>, "children"> {
  tone?: BadgeTone;
  scale?: BadgeScale;
  leading?: ReactNode;
  children: ReactNode;
}

export function Badge({
  tone = "neutral",
  scale = "md",
  leading,
  children,
  ...rest
}: BadgeProps) {
  const isPrimitiveChild =
    typeof children === "string" || typeof children === "number";

  return (
    <BadgeFrame tone={tone} scale={scale} {...rest}>
      {leading}
      {isPrimitiveChild ? (
        <Text
          fontFamily="$body"
          fontSize={scale === "sm" ? "$1" : "$2"}
          lineHeight={scale === "sm" ? "$1" : "$2"}
          fontWeight="600"
          color={badgeTextColorMap[tone]}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </BadgeFrame>
  );
}
