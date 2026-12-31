import { View, styled, type GetProps } from "@tamagui/core";
import { createContext, useContext, useState, type ReactNode } from "react";
import { XStack, YStack } from "./layout";
import { Text } from "./text";

export type RadioSize = "sm" | "md";
export type RadioOrientation = "vertical" | "horizontal";

interface RadioGroupContextValue {
  value: string | undefined;
  onSelect: (value: string) => void;
  disabled: boolean;
  invalid: boolean;
  controlSize: RadioSize;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

const RadioCircle = styled(View, {
  name: "StarterRadio",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "$full",
  borderWidth: 1.5,
  flexShrink: 0,
  backgroundColor: "$surface",
  borderColor: "$borderColorHover",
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
    selected: {
      true: {
        borderColor: "$primary",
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
  },
});

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioItemProps
  extends Omit<GetProps<typeof RadioCircle>, "selected" | "children" | "onPress"> {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  controlSize?: RadioSize;
}

export interface RadioGroupProps
  extends Omit<GetProps<typeof YStack>, "defaultValue" | "onChange"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options?: RadioOption[];
  orientation?: RadioOrientation;
  controlSize?: RadioSize;
  invalid?: boolean;
  disabled?: boolean;
  children?: ReactNode;
}

/**
 * Single-choice radio item used inside `RadioGroup`.
 */
export function RadioItem({
  value,
  label,
  description,
  disabled: itemDisabled = false,
  controlSize: itemSize,
  onKeyDown,
  "aria-label": ariaLabel,
  ...rest
}: RadioItemProps) {
  const ctx = useContext(RadioGroupContext);
  if (!ctx) {
    throw new Error("RadioItem must be rendered inside RadioGroup.");
  }

  const isSelected = ctx.value === value;
  const isDisabled = ctx.disabled || itemDisabled;
  const resolvedSize = itemSize ?? ctx.controlSize;
  const dotSize = resolvedSize === "sm" ? 8 : 10;

  const select = () => {
    if (isDisabled) return;
    ctx.onSelect(value);
  };

  const handleKeyDown: NonNullable<RadioItemProps["onKeyDown"]> = (event) => {
    onKeyDown?.(event);
    if (event?.defaultPrevented) return;
    if (event?.key === " " || event?.key === "Enter") {
      event.preventDefault?.();
      select();
    }
  };

  return (
    <XStack
      alignItems={description ? "flex-start" : "center"}
      gap="$3"
      opacity={isDisabled ? 0.6 : 1}
      onPress={isDisabled ? undefined : select}
      $platform-web={{ cursor: isDisabled ? "not-allowed" : "pointer" }}
    >
      <RadioCircle
        controlSize={resolvedSize}
        selected={isSelected}
        invalid={ctx.invalid}
        disabled={isDisabled}
        role="radio"
        aria-checked={isSelected}
        aria-disabled={isDisabled}
        aria-label={ariaLabel ?? (typeof label === "string" ? label : undefined)}
        tabIndex={isDisabled ? -1 : 0}
        marginTop={description ? 2 : 0}
        onPress={(event: { stopPropagation?: () => void }) => {
          event?.stopPropagation?.();
          select();
        }}
        onKeyDown={handleKeyDown}
        {...rest}
      >
        {isSelected && (
          <View
            width={dotSize}
            height={dotSize}
            borderRadius="$full"
            backgroundColor={ctx.invalid ? "$danger" : "$primary"}
          />
        )}
      </RadioCircle>
      <YStack flex={1} gap={2}>
        {typeof label === "string" || typeof label === "number" ? (
          <Text
            variant="body"
            color={ctx.invalid ? "$danger" : "$color"}
            fontWeight="500"
          >
            {label}
          </Text>
        ) : (
          label
        )}
        {description !== undefined &&
          description !== null &&
          (typeof description === "string" || typeof description === "number" ? (
            <Text variant="muted">{description}</Text>
          ) : (
            description
          ))}
      </YStack>
    </XStack>
  );
}

/**
 * Accessible radio group supporting controlled/uncontrolled state, vertical or
 * horizontal layout, declarative `options`, or composable `RadioItem` children.
 */
export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  options,
  orientation = "vertical",
  controlSize = "md",
  invalid = false,
  disabled = false,
  gap = "$3",
  children,
  ...rest
}: RadioGroupProps) {
  const [internalValue, setInternalValue] = useState<string | undefined>(
    defaultValue,
  );
  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;

  const onSelect = (next: string) => {
    if (disabled) return;
    if (!isControlled) {
      setInternalValue(next);
    }
    onValueChange?.(next);
  };

  const content = options
    ? options.map((option) => (
        <RadioItem
          key={option.value}
          value={option.value}
          label={option.label}
          description={option.description}
          disabled={option.disabled}
        />
      ))
    : children;

  return (
    <RadioGroupContext.Provider
      value={{
        value: activeValue,
        onSelect,
        disabled,
        invalid,
        controlSize,
      }}
    >
      <YStack
        role="radiogroup"
        aria-invalid={invalid}
        aria-disabled={disabled}
        flexDirection={orientation === "horizontal" ? "row" : "column"}
        flexWrap={orientation === "horizontal" ? "wrap" : undefined}
        gap={gap}
        {...rest}
      >
        {content}
      </YStack>
    </RadioGroupContext.Provider>
  );
}
