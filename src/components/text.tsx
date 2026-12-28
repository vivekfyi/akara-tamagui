import { Text as TamaguiText, styled, type GetProps } from "@tamagui/core";

export const Text = styled(TamaguiText, {
  name: "StarterText",
  fontFamily: "$body",
  color: "$color",
  variants: {
    variant: {
      title: {
        fontFamily: "$heading",
        fontSize: "$8",
        fontWeight: "700",
        lineHeight: "$8",
        letterSpacing: "$8",
      },
      heading: {
        fontFamily: "$heading",
        fontSize: "$6",
        fontWeight: "600",
        lineHeight: "$6",
        letterSpacing: "$6",
      },
      body: {
        fontFamily: "$body",
        fontSize: "$4",
        lineHeight: "$4",
      },
      label: {
        fontFamily: "$body",
        fontSize: "$3",
        fontWeight: "600",
        lineHeight: "$3",
      },
      caption: {
        fontFamily: "$body",
        fontSize: "$2",
        lineHeight: "$2",
      },
      muted: {
        fontFamily: "$body",
        color: "$mutedForeground",
        fontSize: "$3",
        lineHeight: "$3",
      },
      code: {
        fontFamily: "$mono",
        fontSize: "$3",
        lineHeight: "$3",
      },
    },
    tone: {
      default: {
        color: "$color",
      },
      muted: {
        color: "$mutedForeground",
      },
      primary: {
        color: "$accentInk",
      },
      success: {
        color: "$success",
      },
      warning: {
        color: "$warning",
      },
      danger: {
        color: "$danger",
      },
      info: {
        color: "$info",
      },
      inverse: {
        color: "$primaryForeground",
      },
    },
  } as const,
  defaultVariants: {
    variant: "body",
  },
});

export type TextProps = GetProps<typeof Text>;
