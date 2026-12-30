import { View, styled, type GetProps } from "@tamagui/core";

export const CardSurface = styled(View, {
  name: "StarterCardSurface",
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderRadius: "$4",
  borderWidth: 1,
  padding: "$4",
  variants: {
    variant: {
      default: {
        backgroundColor: "$surface",
        borderColor: "$borderColor",
        borderWidth: 1,
      },
      muted: {
        backgroundColor: "$muted",
        borderColor: "transparent",
        borderWidth: 0,
      },
      elevated: {
        backgroundColor: "$surface",
        borderColor: "$borderColor",
        borderWidth: 1,
        shadowColor: "$shadowColor",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 24,
        elevation: 4,
      },
    },
    paddingPreset: {
      none: {
        padding: 0,
      },
      sm: {
        padding: "$3",
      },
      md: {
        padding: "$4",
      },
      lg: {
        padding: "$6",
      },
    },
    interactive: {
      true: {
        "$platform-web": {
          cursor: "pointer",
        },
        hoverStyle: {
          borderColor: "$borderColorHover",
        },
        pressStyle: {
          backgroundColor: "$muted",
          borderColor: "$borderColorHover",
        },
        focusVisibleStyle: {
          outlineColor: "$focusRing",
          outlineStyle: "solid",
          outlineWidth: 2,
          outlineOffset: 2,
        },
      },
    },
  } as const,
  defaultVariants: {
    variant: "default",
    paddingPreset: "md",
  },
});

export type CardSurfaceProps = GetProps<typeof CardSurface>;
