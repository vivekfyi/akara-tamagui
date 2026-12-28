import { View, styled, type GetProps } from "@tamagui/core";

export const XStack = styled(View, {
  name: "StarterXStack",
  flexDirection: "row",
});

export type XStackProps = GetProps<typeof XStack>;

export const YStack = styled(View, {
  name: "StarterYStack",
  flexDirection: "column",
});

export type YStackProps = GetProps<typeof YStack>;

export const Separator = styled(View, {
  name: "StarterSeparator",
  backgroundColor: "$borderColor",
  flexShrink: 0,
  variants: {
    orientation: {
      horizontal: {
        height: 1,
        width: "100%",
      },
      vertical: {
        width: 1,
        alignSelf: "stretch",
      },
    },
  } as const,
  defaultVariants: {
    orientation: "horizontal",
  },
});

export type SeparatorProps = GetProps<typeof Separator>;
