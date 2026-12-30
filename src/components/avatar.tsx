import { View, styled, type GetProps } from "@tamagui/core";
import type { ReactNode } from "react";
import { Text } from "./text";

export type AvatarScale = "sm" | "md" | "lg" | "xl";
export type AvatarTone = "accent" | "neutral" | "primary";

const AvatarFrame = styled(View, {
  name: "StarterAvatar",
  borderRadius: "$full",
  overflow: "hidden",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  variants: {
    controlSize: {
      sm: {
        width: 28,
        height: 28,
      },
      md: {
        width: 36,
        height: 36,
      },
      lg: {
        width: 48,
        height: 48,
      },
      xl: {
        width: 64,
        height: 64,
      },
    },
    tone: {
      accent: {
        backgroundColor: "$accentSoft",
      },
      neutral: {
        backgroundColor: "$muted",
      },
      primary: {
        backgroundColor: "$primary",
      },
    },
  } as const,
  defaultVariants: {
    controlSize: "md",
    tone: "accent",
  },
});

const avatarTextColorMap: Record<AvatarTone, string> = {
  accent: "$accentInk",
  neutral: "$color",
  primary: "$primaryForeground",
};

const avatarFontSizeMap: Record<AvatarScale, "$1" | "$2" | "$4" | "$6"> = {
  sm: "$1",
  md: "$2",
  lg: "$4",
  xl: "$6",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export interface AvatarProps extends Omit<GetProps<typeof AvatarFrame>, "children"> {
  name?: string;
  initials?: string;
  /** Optional custom image node (e.g. expo-image, React Native Image, or web img). */
  media?: ReactNode;
  controlSize?: AvatarScale;
  tone?: AvatarTone;
}

export function Avatar({
  name,
  initials,
  media,
  controlSize = "md",
  tone = "accent",
  "aria-label": ariaLabel,
  ...rest
}: AvatarProps) {
  const label = ariaLabel ?? name;
  const displayInitials =
    initials ?? (name ? getInitials(name) : "");

  return (
    <AvatarFrame
      controlSize={controlSize}
      tone={tone}
      role="img"
      aria-label={label}
      {...rest}
    >
      {media ?? (
        <Text
          fontFamily="$body"
          fontSize={avatarFontSizeMap[controlSize]}
          lineHeight={avatarFontSizeMap[controlSize]}
          fontWeight="700"
          color={avatarTextColorMap[tone]}
        >
          {displayInitials}
        </Text>
      )}
    </AvatarFrame>
  );
}
