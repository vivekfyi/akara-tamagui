import { View, styled, type GetProps } from "@tamagui/core";
import { useState, type ReactNode } from "react";
import { XStack } from "./layout";
import { Text } from "./text";

export type SwitchScale = "sm" | "md";

const SwitchTrack = styled(View, {
  name: "StarterSwitch",
  flexDirection: "row",
  alignItems: "center",
  borderRadius: "$full",
  borderWidth: 1,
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
        width: 36,
        height: 20,
        padding: 2,
      },
      md: {
        width: 44,
        height: 24,
        padding: 2,
      },
    },
    checked: {
      true: {
        backgroundColor: "$primary",
        borderColor: "$primary",
        justifyContent: "flex-end",
      },
      false: {
        backgroundColor: "$mutedPress",
        borderColor: "$borderColorHover",
        justifyContent: "flex-start",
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
    checked: false,
  },
});

const SwitchThumb = styled(View, {
  name: "StarterSwitchThumb",
  borderRadius: "$full",
  backgroundColor: "$surface",
  shadowColor: "$shadowColor",
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 1,
  shadowRadius: 2,
  variants: {
    controlSize: {
      sm: {
        width: 14,
        height: 14,
      },
      md: {
        width: 18,
        height: 18,
      },
    },
  } as const,
  defaultVariants: {
    controlSize: "md",
  },
});

export interface SwitchProps
  extends Omit<
    GetProps<typeof SwitchTrack>,
    "checked" | "defaultChecked" | "children" | "onPress"
  > {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  controlSize?: SwitchScale;
  disabled?: boolean;
  label?: ReactNode;
}

export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  controlSize = "md",
  disabled = false,
  label,
  "aria-label": ariaLabel,
  onKeyDown,
  ...rest
}: SwitchProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : internalChecked;

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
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

  const control = (
    <SwitchTrack
      controlSize={controlSize}
      checked={isChecked}
      disabled={disabled}
      role="switch"
      aria-checked={isChecked}
      aria-disabled={disabled}
      aria-label={ariaLabel}
      tabIndex={disabled ? -1 : 0}
      onPress={toggle}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      <SwitchThumb controlSize={controlSize} />
    </SwitchTrack>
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
