import { View, isWeb, styled, type GetProps } from "@tamagui/core";
import { useEffect, useState, type ReactNode } from "react";
import { Label } from "./field";
import { YStack } from "./layout";
import { Sheet, type SheetProps } from "./sheet";
import { Text } from "./text";

export type SelectScale = "sm" | "md" | "lg";
export type SelectPresentation = "inline" | "sheet";

export interface SelectOption<Value extends string = string> {
  label: string;
  value: Value;
  description?: string;
  disabled?: boolean;
}

const SelectTrigger = styled(View, {
  name: "StarterSelectTrigger",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "$2",
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderWidth: 1,
  borderRadius: "$3",
  "$platform-web": {
    cursor: "pointer",
  },
  hoverStyle: {
    borderColor: "$borderColorHover",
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
    open: {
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

const SelectMenu = styled(YStack, {
  name: "StarterSelectMenu",
  position: "absolute",
  top: "100%",
  left: 0,
  right: 0,
  marginTop: "$1",
  zIndex: "$100",
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderWidth: 1,
  borderRadius: "$3",
  padding: "$1",
  gap: 2,
  shadowColor: "$shadowColor",
  shadowOffset: { width: 0, height: 12 },
  shadowOpacity: 1,
  shadowRadius: 28,
});

const SelectOptionRow = styled(View, {
  name: "StarterSelectOption",
  flexDirection: "column",
  gap: 2,
  paddingHorizontal: "$3",
  paddingVertical: "$2",
  borderRadius: "$2",
  "$platform-web": {
    cursor: "pointer",
  },
  variants: {
    selected: {
      true: {
        backgroundColor: "$accentSoft",
      },
      false: {
        backgroundColor: "transparent",
        hoverStyle: {
          backgroundColor: "$muted",
        },
      },
    },
    highlighted: {
      true: {
        backgroundColor: "$muted",
      },
    },
    disabled: {
      true: {
        opacity: 0.45,
        pointerEvents: "none",
        "$platform-web": {
          cursor: "not-allowed",
        },
      },
    },
  } as const,
});

const triggerFontSizeMap: Record<SelectScale, "$3" | "$4" | "$5"> = {
  sm: "$3",
  md: "$4",
  lg: "$5",
};

export interface SelectProps<Value extends string = string>
  extends Omit<GetProps<typeof SelectTrigger>, "children" | "open"> {
  options: SelectOption<Value>[];
  value?: Value;
  defaultValue?: Value;
  onValueChange?: (value: Value) => void;
  /** Optional inline label rendered above the trigger (also used as sheet title). */
  label?: ReactNode;
  placeholder?: string;
  emptyText?: string;
  controlSize?: SelectScale;
  /** Use "sheet" to avoid clipping inside native ScrollView/FlatList containers. */
  presentation?: SelectPresentation;
  sheetProps?: Omit<SheetProps, "open" | "onOpenChange" | "children">;
  invalid?: boolean;
  disabled?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  chevron?: ReactNode;
}

/**
 * Accessible dropdown select with optional `presentation="sheet"` mode to
 * prevent clipping inside native ScrollView / FlatList containers.
 */
export function Select<Value extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  label,
  placeholder = "Select an option",
  emptyText = "No options",
  controlSize = "md",
  presentation = "inline",
  sheetProps,
  invalid = false,
  disabled = false,
  open,
  defaultOpen = false,
  onOpenChange,
  chevron,
  onKeyDown,
  "aria-label": ariaLabel,
  ...rest
}: SelectProps<Value>) {
  const [internalValue, setInternalValue] = useState<Value | undefined>(
    defaultValue,
  );
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const isValueControlled = value !== undefined;
  const isOpenControlled = open !== undefined;
  const selectedValue = isValueControlled ? value : internalValue;
  const isOpen = isOpenControlled ? open : internalOpen;

  const selectedOption = options.find((opt) => opt.value === selectedValue);

  const setOpen = (next: boolean) => {
    if (disabled && next) return;
    if (!isOpenControlled) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
    if (next) {
      const idx = options.findIndex(
        (opt) => opt.value === selectedValue && !opt.disabled,
      );
      setHighlightedIndex(idx);
    }
  };

  useEffect(() => {
    if (!isWeb || !isOpen || presentation === "sheet") return;
    if (typeof window === "undefined") return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, presentation]);

  const choose = (option: SelectOption<Value>) => {
    if (option.disabled) return;
    if (!isValueControlled) {
      setInternalValue(option.value);
    }
    onValueChange?.(option.value);
    setOpen(false);
  };

  const moveHighlight = (delta: 1 | -1) => {
    if (options.length === 0) return;
    let next = highlightedIndex;
    for (let i = 0; i < options.length; i += 1) {
      next = (next + delta + options.length) % options.length;
      if (!options[next].disabled) {
        setHighlightedIndex(next);
        return;
      }
    }
  };

  const handleKeyDown = (event: any) => {
    onKeyDown?.(event);
    if (event?.defaultPrevented || disabled) return;
    const key = event?.key;
    if (key === "Escape") {
      setOpen(false);
    } else if (key === "ArrowDown") {
      event.preventDefault?.();
      if (!isOpen) setOpen(true);
      else moveHighlight(1);
    } else if (key === "ArrowUp") {
      event.preventDefault?.();
      if (!isOpen) setOpen(true);
      else moveHighlight(-1);
    } else if (key === "Enter" || key === " ") {
      event.preventDefault?.();
      if (
        isOpen &&
        presentation === "inline" &&
        highlightedIndex >= 0 &&
        options[highlightedIndex]
      ) {
        choose(options[highlightedIndex]);
      } else {
        setOpen(!isOpen);
      }
    }
  };

  const optionItems =
    options.length === 0 ? (
      <View paddingHorizontal="$3" paddingVertical="$2">
        <Text variant="muted">{emptyText}</Text>
      </View>
    ) : (
      options.map((option, index) => {
        const isSelected = option.value === selectedValue;
        const isHighlighted =
          presentation === "inline" && index === highlightedIndex && !isSelected;
        return (
          <SelectOptionRow
            key={option.value}
            selected={isSelected}
            highlighted={isHighlighted}
            disabled={option.disabled}
            role="option"
            aria-selected={isSelected}
            aria-disabled={option.disabled}
            onPress={() => choose(option)}
          >
            <Text
              variant="body"
              fontSize="$3"
              lineHeight="$3"
              fontWeight={isSelected ? "600" : "400"}
              color={isSelected ? "$accentInk" : "$color"}
              numberOfLines={1}
            >
              {option.label}
            </Text>
            {option.description && (
              <Text variant="caption" tone="muted" numberOfLines={1}>
                {option.description}
              </Text>
            )}
          </SelectOptionRow>
        );
      })
    );

  const resolvedAriaLabel =
    ariaLabel ?? (typeof label === "string" ? label : undefined);

  const trigger = (
    <SelectTrigger
      controlSize={controlSize}
      open={isOpen}
      invalid={invalid}
      disabled={disabled}
      role="combobox"
      aria-expanded={isOpen}
      aria-haspopup="listbox"
      aria-disabled={disabled}
      aria-invalid={invalid}
      aria-label={resolvedAriaLabel}
      tabIndex={disabled ? -1 : 0}
      onPress={() => setOpen(!isOpen)}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      <Text
        fontFamily="$body"
        fontSize={triggerFontSizeMap[controlSize]}
        lineHeight={triggerFontSizeMap[controlSize]}
        color={selectedOption ? "$color" : "$placeholderColor"}
        numberOfLines={1}
        flex={1}
      >
        {selectedOption ? selectedOption.label : placeholder}
      </Text>
      {chevron ?? (
        <Text variant="muted" fontSize="$2" aria-hidden>
          {isOpen ? "▴" : "▾"}
        </Text>
      )}
    </SelectTrigger>
  );

  return (
    <YStack
      position="relative"
      gap={label !== undefined && label !== null ? "$2" : undefined}
      zIndex={isOpen && presentation === "inline" ? "$100" : undefined}
    >
      {label !== undefined && label !== null && (
        <Label invalid={invalid} disabled={disabled}>
          {label}
        </Label>
      )}
      {trigger}

      {isOpen && presentation === "inline" && (
        <SelectMenu role={"listbox" as any} aria-label={resolvedAriaLabel}>
          {optionItems}
        </SelectMenu>
      )}

      {presentation === "sheet" && (
        <Sheet
          open={isOpen}
          onOpenChange={setOpen}
          title={label ?? resolvedAriaLabel ?? placeholder}
          scrollable
          {...sheetProps}
        >
          <YStack role={"listbox" as any} aria-label={resolvedAriaLabel} gap={2}>
            {optionItems}
          </YStack>
        </Sheet>
      )}
    </YStack>
  );
}
