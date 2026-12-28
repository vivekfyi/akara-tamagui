import { Text as TamaguiText, styled } from "@tamagui/core";

export const Text = styled(TamaguiText, {
  name: "StarterText",
  color: "$color",
  variants: {
    variant: {
      title: {
        fontSize: "$8",
        fontWeight: "700",
        lineHeight: "$9",
      },
      heading: {
        fontSize: "$6",
        fontWeight: "600",
        lineHeight: "$7",
      },
      body: {
        fontSize: "$4",
        lineHeight: "$6",
      },
      muted: {
        color: "$mutedForeground",
        fontSize: "$3",
        lineHeight: "$5",
      },
    },
  } as const,
  defaultVariants: {
    variant: "body",
  },
});
