import { Input as TamaguiInput } from "@tamagui/input";
import { styled, type GetProps } from "@tamagui/core";

export const Input = styled(TamaguiInput, {
  name: "StarterInput",
  fontFamily: "$body",
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderWidth: 1,
  borderRadius: "$3",
  color: "$color",
  placeholderTextColor: "$placeholderColor",
  fontSize: "$4",
  height: 48,
  paddingHorizontal: "$4",
  hoverStyle: {
    borderColor: "$borderColorHover",
  },
  // Keep borderWidth at 1 on focus to avoid layout shift; highlight with outline instead.
  focusStyle: {
    borderColor: "$focusRing",
    outlineColor: "$focusRing",
    outlineStyle: "solid",
    outlineWidth: 1,
  },
  focusVisibleStyle: {
    borderColor: "$focusRing",
    outlineColor: "$focusRing",
    outlineStyle: "solid",
    outlineWidth: 2,
    outlineOffset: 1,
  },
  variants: {
    scale: {
      sm: {
        height: 36,
        paddingHorizontal: "$3",
        fontSize: "$3",
      },
      md: {
        height: 48,
        paddingHorizontal: "$4",
        fontSize: "$4",
      },
      lg: {
        height: 56,
        paddingHorizontal: "$5",
        fontSize: "$5",
      },
    },
    invalid: {
      true: {
        borderColor: "$danger",
        hoverStyle: {
          borderColor: "$dangerHover",
        },
        focusStyle: {
          borderColor: "$danger",
          outlineColor: "$danger",
          outlineStyle: "solid",
          outlineWidth: 1,
        },
        focusVisibleStyle: {
          borderColor: "$danger",
          outlineColor: "$danger",
          outlineStyle: "solid",
          outlineWidth: 2,
          outlineOffset: 1,
        },
      },
    },
    disabled: {
      true: {
        opacity: 0.6,
        backgroundColor: "$muted",
        pointerEvents: "none",
        "$platform-web": {
          cursor: "not-allowed",
        },
      },
    },
  } as const,
  defaultVariants: {
    scale: "md",
  },
});

export type InputProps = GetProps<typeof Input>;
