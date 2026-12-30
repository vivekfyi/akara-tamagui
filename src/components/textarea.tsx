import { TextArea as TamaguiTextArea } from "@tamagui/input";
import { isWeb, styled, type GetProps } from "@tamagui/core";

export const TextArea = styled(TamaguiTextArea, {
  name: "StarterTextArea",
  unstyled: true,
  fontFamily: "$body",
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderWidth: 1,
  borderRadius: "$3",
  color: "$color",
  placeholderTextColor: "$placeholderColor",
  fontSize: "$4",
  lineHeight: "$4",
  minHeight: 96,
  minWidth: 0,
  outlineWidth: 0,
  ...(isWeb ? { tabIndex: 0 } : { focusable: true }),
  paddingHorizontal: "$4",
  paddingVertical: "$3",
  textAlignVertical: "top",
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
    controlSize: {
      sm: {
        minHeight: 72,
        paddingHorizontal: "$3",
        paddingVertical: "$2",
        fontSize: "$3",
        lineHeight: "$3",
      },
      md: {
        minHeight: 96,
        paddingHorizontal: "$4",
        paddingVertical: "$3",
        fontSize: "$4",
        lineHeight: "$4",
      },
      lg: {
        minHeight: 128,
        paddingHorizontal: "$5",
        paddingVertical: "$4",
        fontSize: "$5",
        lineHeight: "$5",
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
    controlSize: "md",
  },
});

export type TextAreaProps = GetProps<typeof TextArea>;
