import { View, isWeb } from "@tamagui/core";
import { useState, type ReactNode } from "react";
import { Input, type InputProps } from "./input";
import { Text } from "./text";

export interface PasswordInputProps
  extends Omit<InputProps, "rightIcon" | "secureTextEntry"> {
  /** Controlled visibility state (true = plain text). */
  visible?: boolean;
  /** Initial visibility when uncontrolled. */
  defaultVisible?: boolean;
  /** Called when the visibility toggle is pressed. */
  onVisibleChange?: (visible: boolean) => void;
  /** Accessible label when password is hidden. */
  showLabel?: string;
  /** Accessible label when password is visible. */
  hideLabel?: string;
  /** Optional custom toggle label/icon renderer. */
  renderToggle?: (visible: boolean) => ReactNode;
}

/**
 * Password field built on `Input` with an accessible show/hide toggle.
 */
export function PasswordInput({
  visible,
  defaultVisible = false,
  onVisibleChange,
  showLabel = "Show password",
  hideLabel = "Hide password",
  renderToggle,
  disabled = false,
  autoCapitalize = "none",
  autoCorrect = false,
  placeholder = "Enter password",
  ...rest
}: PasswordInputProps) {
  const [internalVisible, setInternalVisible] = useState(defaultVisible);
  const isControlled = visible !== undefined;
  const isVisible = isControlled ? visible : internalVisible;

  const toggle = () => {
    if (disabled) return;
    const next = !isVisible;
    if (!isControlled) {
      setInternalVisible(next);
    }
    onVisibleChange?.(next);
  };

  const handleKeyDown = (event: {
    key?: string;
    preventDefault?: () => void;
  }) => {
    if (event?.key === " " || event?.key === "Enter") {
      event.preventDefault?.();
      toggle();
    }
  };

  return (
    <Input
      secureTextEntry={!isVisible}
      {...(isWeb ? { type: isVisible ? "text" : "password" } : null)}
      autoCapitalize={autoCapitalize}
      autoCorrect={autoCorrect}
      placeholder={placeholder}
      disabled={disabled}
      rightIcon={
        <View
          role="button"
          aria-label={isVisible ? hideLabel : showLabel}
          aria-pressed={isVisible}
          aria-disabled={disabled}
          tabIndex={disabled ? -1 : 0}
          paddingHorizontal={6}
          paddingVertical={2}
          borderRadius="$2"
          hoverStyle={{ backgroundColor: "$muted" }}
          pressStyle={{ backgroundColor: "$mutedHover" }}
          $platform-web={{ cursor: disabled ? "not-allowed" : "pointer" }}
          onPress={toggle}
          onKeyDown={handleKeyDown}
        >
          {renderToggle ? (
            renderToggle(isVisible)
          ) : (
            <Text variant="caption" tone="primary" fontWeight="600">
              {isVisible ? "Hide" : "Show"}
            </Text>
          )}
        </View>
      }
      {...rest}
    />
  );
}
