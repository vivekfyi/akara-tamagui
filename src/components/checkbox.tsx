import { View, styled, type GetProps } from "@tamagui/core";
import { useState, type ReactNode } from "react";
import { XStack } from "./layout";
import { Text } from "./text";

export type CheckboxScale = "sm" | "md";

const CheckboxFrame = styled(View, {
  name: "StarterCheckbox",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "$1",
  borderWidth: 1.5,
  flexShrink: 0,
  "$platform-web": {
    cursor: "pointer",
  },
  focusVisibleStyle: {
    outlineColor: "$focusRing",
    outlineStyle: "solid",
    outlineWidth: 2,
    outlineOffset: 2,
  },
  variants: {
    controlSize: {
      sm: {
        width: 18,
        height: 18,
      },
      md: {
        width: 22,
        height: 22,
      },
    },
    active: {
      true: {
        backgroundColor: "$primary",
        borderColor: "$primary",
        hoverStyle: {
          backgroundColor: "$primaryHover",
          borderColor: "$primaryHover",
        },
      },
      false: {
        backgroundColor: "$surface",
        borderColor: "$borderColorHover",
        hoverStyle: {
          borderColor: "$primary",
        },
      },
    },
    invalid: {
      true: {
        borderColor: "$danger",
      },
    },
    disabled: {
      true: {
        opacity: 0.5,
        pointerEvents: "none",
        "$platform-web": {
          cursor: "not-allowed",
        },
      },
    },
  } as const,
  defaultVariants: {
    controlSize: "md",
    active: false,
  },
});

export interface CheckboxProps
  extends Omit<
    GetProps<typeof CheckboxFrame>,
    "active" | "children" | "onPress"
  > {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  controlSize?: CheckboxScale;
  invalid?: boolean;
  disabled?: boolean;
  label?: ReactNode;
}

export function Checkbox({
  checked,
  defaultChecked = false,
  indeterminate = false,
  onCheckedChange,
  controlSize = "md",
  invalid = false,
  disabled = false,
  label,
  "aria-label": ariaLabel,
  onKeyDown,
  ...rest
}: CheckboxProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;
  const isActive = isChecked || indeterminate;

  const toggle = () => {
    if (disabled) return;
    const next = indeterminate ? true : !isChecked;
    if (!isControlled) {
      setInternalChecked(next);
    }
    onCheckedChange?.(next);
  };

  const handleKeyDown = (event: any) => {
    onKeyDown?.(event);
    if (event?.defaultPrevented) return;
    if (event?.key === " " || event?.key === "Enter") {
      event.preventDefault?.();
      toggle();
    }
  };

  const checkWidth = controlSize === "sm" ? 9 : 11;
  const checkHeight = controlSize === "sm" ? 5 : 6;
  const dashWidth = controlSize === "sm" ? 8 : 10;

  const control = (
    <CheckboxFrame
      controlSize={controlSize}
      active={isActive}
      invalid={invalid}
      disabled={disabled}
      role="checkbox"
      aria-checked={indeterminate ? "mixed" : isChecked}
      aria-disabled={disabled}
      aria-label={ariaLabel}
      tabIndex={disabled ? -1 : 0}
      onPress={toggle}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {indeterminate ? (
        <View
          width={dashWidth}
          height={2}
          borderRadius="$full"
          backgroundColor="$primaryForeground"
        />
      ) : isChecked ? (
        <View
          width={checkWidth}
          height={checkHeight}
          borderLeftWidth={2}
          borderBottomWidth={2}
          borderColor="$primaryForeground"
          transform={[{ rotate: "-45deg" }, { translateY: -1 }]}
        />
      ) : null}
    </CheckboxFrame>
  );

  if (label === undefined || label === null) {
    return control;
  }

  return (
    <XStack alignItems="center" gap="$3" opacity={disabled ? 0.6 : 1}>
      {control}
      {typeof label === "string" || typeof label === "number" ? (
        <Text
          variant="body"
          color={invalid ? "$danger" : "$color"}
          onPress={disabled ? undefined : toggle}
          $platform-web={{ cursor: disabled ? "not-allowed" : "pointer" }}
        >
          {label}
        </Text>
      ) : (
        label
      )}
    </XStack>
  );
}
