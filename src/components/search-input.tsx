import { View } from "@tamagui/core";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Input, type InputProps } from "./input";
import { Spinner } from "./spinner";
import { Text } from "./text";

export interface SearchInputProps extends Omit<InputProps, "leftIcon" | "rightIcon"> {
  /** Called when the clear button is pressed. */
  onClear?: () => void;
  /** Shows a loading spinner in place of the clear button. */
  loading?: boolean;
  /** Debounced callback invoked after `debounceMs` of typing inactivity. */
  onSearchChange?: (query: string) => void;
  /** Debounce interval in milliseconds for `onSearchChange`. */
  debounceMs?: number;
  /** Accessible label for the clear button. */
  clearLabel?: string;
  /** Custom leading search icon node. */
  searchIcon?: ReactNode;
  /** Custom clear icon node. */
  clearIcon?: ReactNode;
}

/**
 * Text input tailored for search bars with optional debouncing, loading
 * indicator, and an accessible clear button.
 */
export function SearchInput({
  value,
  defaultValue = "",
  onChangeText,
  onClear,
  onSearchChange,
  debounceMs = 250,
  loading = false,
  clearLabel = "Clear search",
  searchIcon,
  clearIcon,
  placeholder = "Search...",
  disabled = false,
  returnKeyType = "search",
  autoCapitalize = "none",
  autoCorrect = false,
  ...rest
}: SearchInputProps) {
  const [internalValue, setInternalValue] = useState(String(defaultValue ?? ""));
  const isControlled = value !== undefined;
  const currentValue = String(isControlled ? value : internalValue);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const scheduleSearch = (next: string) => {
    if (!onSearchChange) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    if (debounceMs <= 0) {
      onSearchChange(next);
      return;
    }
    timerRef.current = setTimeout(() => {
      onSearchChange(next);
    }, debounceMs);
  };

  const handleChangeText = (next: string) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    onChangeText?.(next);
    scheduleSearch(next);
  };

  const handleClear = () => {
    if (disabled) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    if (!isControlled) {
      setInternalValue("");
    }
    onChangeText?.("");
    onSearchChange?.("");
    onClear?.();
  };

  const handleClearKeyDown = (event: {
    key?: string;
    preventDefault?: () => void;
  }) => {
    if (event?.key === " " || event?.key === "Enter") {
      event.preventDefault?.();
      handleClear();
    }
  };

  const rightSlot = loading ? (
    <Spinner controlSize="sm" tone="muted" aria-label="Searching" />
  ) : currentValue.length > 0 && !disabled ? (
    <View
      role="button"
      aria-label={clearLabel}
      tabIndex={0}
      paddingHorizontal={6}
      paddingVertical={2}
      borderRadius="$full"
      hoverStyle={{ backgroundColor: "$muted" }}
      pressStyle={{ backgroundColor: "$mutedHover" }}
      $platform-web={{ cursor: "pointer" }}
      onPress={handleClear}
      onKeyDown={handleClearKeyDown}
    >
      {clearIcon ?? (
        <Text variant="muted" fontSize="$4" lineHeight="$3" fontWeight="600">
          ×
        </Text>
      )}
    </View>
  ) : undefined;

  return (
    <Input
      value={currentValue}
      onChangeText={handleChangeText}
      placeholder={placeholder}
      disabled={disabled}
      returnKeyType={returnKeyType}
      autoCapitalize={autoCapitalize}
      autoCorrect={autoCorrect}
      leftIcon={
        searchIcon ?? (
          <Text variant="muted" fontSize="$3" aria-hidden>
            ⌕
          </Text>
        )
      }
      rightIcon={rightSlot}
      {...rest}
    />
  );
}
