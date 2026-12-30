import { Input as TamaguiInput } from "@tamagui/input";
import { View, isWeb, styled, type GetProps } from "@tamagui/core";
import { useState, type ReactNode, type Ref } from "react";

const InputFrame = styled(TamaguiInput, {
  name: "StarterInput",
  unstyled: true,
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
  minWidth: 0,
  outlineWidth: 0,
  ...(isWeb ? { tabIndex: 0 } : { focusable: true }),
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
    controlSize: "md",
  },
});

const InputGroup = styled(View, {
  name: "StarterInputGroup",
  flexDirection: "row",
  alignItems: "center",
  gap: "$2",
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderWidth: 1,
  borderRadius: "$3",
  paddingHorizontal: "$3",
  hoverStyle: {
    borderColor: "$borderColorHover",
  },
  variants: {
    controlSize: {
      sm: {
        height: 36,
      },
      md: {
        height: 48,
      },
      lg: {
        height: 56,
      },
    },
    focused: {
      true: {
        borderColor: "$focusRing",
        outlineColor: "$focusRing",
        outlineStyle: "solid",
        outlineWidth: 1,
      },
    },
    invalid: {
      true: {
        borderColor: "$danger",
        hoverStyle: {
          borderColor: "$dangerHover",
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

export interface InputProps extends GetProps<typeof InputFrame> {
  /** Ref forwarded to the underlying input element. */
  ref?: Ref<any>;
  /** Leading icon slot. */
  leftIcon?: ReactNode;
  /** Trailing icon slot. */
  rightIcon?: ReactNode;
}

export function Input({
  ref,
  leftIcon,
  rightIcon,
  controlSize = "md",
  invalid,
  disabled,
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const [focused, setFocused] = useState(false);

  if (!leftIcon && !rightIcon) {
    return (
      <InputFrame
        ref={ref}
        controlSize={controlSize}
        invalid={invalid}
        disabled={disabled}
        onFocus={onFocus}
        onBlur={onBlur}
        {...rest}
      />
    );
  }

  return (
    <InputGroup
      controlSize={controlSize}
      focused={focused}
      invalid={invalid}
      disabled={disabled}
    >
      {leftIcon}
      <InputFrame
        ref={ref}
        controlSize={controlSize}
        invalid={invalid}
        disabled={disabled}
        flex={1}
        minWidth={0}
        height="100%"
        borderWidth={0}
        paddingHorizontal={0}
        backgroundColor="transparent"
        focusStyle={{ borderWidth: 0, outlineWidth: 0 }}
        focusVisibleStyle={{ borderWidth: 0, outlineWidth: 0 }}
        onFocus={(event: any) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event: any) => {
          setFocused(false);
          onBlur?.(event);
        }}
        {...rest}
      />
      {rightIcon}
    </InputGroup>
  );
}
