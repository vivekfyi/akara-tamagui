import { Button as TamaguiButton } from "@tamagui/button";
import { styled, type GetProps } from "@tamagui/core";
import type { ReactNode } from "react";
import { Spinner } from "./spinner";
import { Text } from "./text";

export const ButtonFrame = styled(TamaguiButton, {
  name: "StarterButton",
  justifyContent: "center",
  alignItems: "center",
  flexWrap: "nowrap",
  flexDirection: "row",
  borderRadius: "$3",
  borderWidth: 1,
  borderColor: "transparent",
  fontWeight: "600",
  height: 48,
  gap: "$2",
  "$platform-web": {
    cursor: "pointer",
  },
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
      "primary-bordered": {
        backgroundColor: "$accentSoft",
        color: "$accentInk",
        borderColor: "$primary",
        borderWidth: 1,
        hoverStyle: {
          backgroundColor: "$muted",
          borderColor: "$primaryHover",
        },
        pressStyle: {
          backgroundColor: "$mutedHover",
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
      link: {
        backgroundColor: "transparent",
        color: "$accentInk",
        borderColor: "transparent",
        height: "auto",
        paddingHorizontal: 0,
        paddingVertical: 0,
        hoverStyle: {
          backgroundColor: "transparent",
          borderColor: "transparent",
          opacity: 0.8,
        },
        pressStyle: {
          backgroundColor: "transparent",
          borderColor: "transparent",
          opacity: 0.65,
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
    controlSize: {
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
      icon: {
        height: 40,
        width: 40,
        paddingHorizontal: 0,
        paddingVertical: 0,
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
    controlSize: "md",
  },
});

export interface ButtonProps
  extends Omit<GetProps<typeof ButtonFrame>, "icon" | "iconAfter"> {
  /** Shows a busy state, disables presses, and sets aria-busy. */
  loading?: boolean;
  /** Alias for `loading` matching app-starter call sites. */
  busy?: boolean;
  /** Optional text shown while loading/busy. */
  loadingText?: ReactNode;
  /** Alias for `loadingText` matching app-starter call sites. */
  busyText?: ReactNode;
  /** Optional custom spinner node rendered while loading/busy. */
  spinner?: ReactNode;
  /** Leading icon slot. */
  leftIcon?: ReactNode;
  /** Trailing icon slot. */
  rightIcon?: ReactNode;
  /** Tamagui Button icon passthrough. */
  icon?: GetProps<typeof ButtonFrame>["icon"];
  /** Tamagui Button iconAfter passthrough. */
  iconAfter?: GetProps<typeof ButtonFrame>["iconAfter"];
}

const buttonTextColorMap = {
  primary: "$primaryForeground",
  "primary-bordered": "$accentInk",
  secondary: "$color",
  outline: "$color",
  ghost: "$color",
  link: "$accentInk",
  destructive: "$dangerForeground",
} as const;

export function Button({
  loading,
  busy,
  loadingText,
  busyText,
  spinner,
  leftIcon,
  rightIcon,
  disabled,
  children,
  tone = "primary",
  controlSize = "md",
  color,
  "aria-busy": ariaBusy,
  ...rest
}: ButtonProps) {
  const isBusy = Boolean(loading ?? busy);
  const isDisabled = Boolean(disabled) || isBusy;
  const displayText = isBusy ? (loadingText ?? busyText ?? children) : children;
  const isLink = tone === "link";
  const isIconSize = controlSize === "icon";
  const resolvedColor = color ?? buttonTextColorMap[tone];

  const content =
    typeof displayText === "string" || typeof displayText === "number" ? (
      <Text
        fontFamily={rest.fontFamily ?? "$body"}
        fontWeight="600"
        fontSize={controlSize === "sm" ? "$3" : controlSize === "lg" ? "$5" : "$4"}
        lineHeight={controlSize === "sm" ? "$3" : controlSize === "lg" ? "$5" : "$4"}
        color={resolvedColor}
        textDecorationLine={isLink ? "underline" : undefined}
      >
        {displayText}
      </Text>
    ) : (
      displayText
    );

  return (
    <ButtonFrame
      tone={tone}
      controlSize={controlSize}
      color={resolvedColor}
      disabled={isDisabled}
      aria-busy={ariaBusy ?? (isBusy || undefined)}
      aria-disabled={isDisabled || undefined}
      {...(isLink
        ? { height: "auto", paddingHorizontal: 0, paddingVertical: 0 }
        : isIconSize
          ? { paddingHorizontal: 0, paddingVertical: 0 }
          : null)}
      {...rest}
    >
      {isBusy ? (
        spinner ?? (
          <Spinner
            controlSize="sm"
            tone={
              tone === "primary" || tone === "destructive"
                ? "primaryForeground"
                : tone === "primary-bordered" || tone === "link"
                  ? "primary"
                  : "foreground"
            }
            aria-hidden
          />
        )
      ) : (
        leftIcon
      )}
      {isIconSize && isBusy ? null : content}
      {!isBusy && rightIcon}
    </ButtonFrame>
  );
}
