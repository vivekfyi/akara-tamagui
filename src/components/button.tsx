import { Button as TamaguiButton, styled } from "tamagui";

export const Button = styled(TamaguiButton, {
  name: "StarterButton",
  borderRadius: "$4",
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
