import { Button as TamaguiButton } from "@tamagui/button";
import { styled } from "@tamagui/core";

export const Button = styled(TamaguiButton, {
  name: "StarterButton",
  borderRadius: "$3",
  fontWeight: "600",
  height: 48,
  variants: {
    tone: {
      primary: {
        backgroundColor: "$primary",
        color: "$primaryForeground",
        borderColor: "$primary",
      },
      secondary: {
        backgroundColor: "$muted",
        color: "$color",
        borderColor: "$muted",
      },
      outline: {
        backgroundColor: "transparent",
        color: "$color",
        borderColor: "$borderColor",
        borderWidth: 1,
      },
      ghost: {
        backgroundColor: "transparent",
        color: "$color",
        borderColor: "transparent",
      },
    },
    scale: {
      sm: {
        height: 36,
        paddingHorizontal: "$3",
      },
      md: {
        height: 48,
        paddingHorizontal: "$4",
      },
      lg: {
        height: 56,
        paddingHorizontal: "$5",
      },
    },
  } as const,
  defaultVariants: {
    tone: "primary",
    scale: "md",
  },
});
