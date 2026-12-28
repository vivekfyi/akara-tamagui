import { Button as TamaguiButton } from "@tamagui/button";
import { styled, type GetProps } from "@tamagui/core";

export const Button = styled(TamaguiButton, {
  name: "StarterButton",
  borderRadius: "$3",
  borderWidth: 1,
  fontWeight: "600",
  height: 48,
  focusVisibleStyle: {
    outlineColor: "$focusRing",
    outlineStyle: "solid",
    outlineWidth: 2,
    outlineOffset: 2,
  },
  disabledStyle: {
    opacity: 0.5,
    pointerEvents: "none",
  },
  variants: {
    disabled: {
      true: {
        opacity: 0.5,
        pointerEvents: "none",
        "$platform-web": {
          cursor: "not-allowed",
        },
      },
    },
    tone: {
      primary: {
        backgroundColor: "$primary",
        color: "$primaryForeground",
        borderColor: "$primary",
        hoverStyle: {
          backgroundColor: "$primaryHover",
          borderColor: "$primaryHover",
        },
        pressStyle: {
          backgroundColor: "$primaryPress",
          borderColor: "$primaryPress",
        },
      },
      secondary: {
        backgroundColor: "$muted",
        color: "$color",
        borderColor: "$muted",
        hoverStyle: {
          backgroundColor: "$mutedHover",
          borderColor: "$mutedHover",
        },
        pressStyle: {
          backgroundColor: "$mutedPress",
          borderColor: "$mutedPress",
        },
      },
      outline: {
        backgroundColor: "transparent",
        color: "$color",
        borderColor: "$borderColor",
        borderWidth: 1,
        hoverStyle: {
          backgroundColor: "$muted",
          borderColor: "$borderColorHover",
        },
        pressStyle: {
          backgroundColor: "$mutedHover",
          borderColor: "$borderColorHover",
        },
      },
      ghost: {
        backgroundColor: "transparent",
        color: "$color",
        borderColor: "transparent",
        hoverStyle: {
          backgroundColor: "$muted",
          borderColor: "transparent",
        },
        pressStyle: {
          backgroundColor: "$mutedHover",
          borderColor: "transparent",
        },
      },
      destructive: {
        backgroundColor: "$danger",
        color: "$dangerForeground",
        borderColor: "$danger",
        hoverStyle: {
          backgroundColor: "$dangerHover",
          borderColor: "$dangerHover",
        },
        pressStyle: {
          backgroundColor: "$dangerPress",
          borderColor: "$dangerPress",
        },
      },
    },
    scale: {
      // On native, pass hitSlop={{ top: 4, bottom: 4 }} for small buttons to keep a 44pt+ touch target.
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
    fullWidth: {
      true: {
        width: "100%",
      },
    },
  } as const,
  defaultVariants: {
    tone: "primary",
    scale: "md",
  },
});

export type ButtonProps = GetProps<typeof Button>;
