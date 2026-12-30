import { View, isAndroid, styled, type GetProps } from "@tamagui/core";
import { useRef, useState } from "react";
import { Input, type InputProps } from "./input";
import { XStack } from "./layout";
import { Text } from "./text";

export type OTPInputScale = "sm" | "md" | "lg";

const OTPSlot = styled(View, {
  name: "StarterOTPSlot",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderWidth: 1,
  borderRadius: "$3",
  variants: {
    controlSize: {
      sm: {
        width: 40,
        height: 44,
      },
      md: {
        width: 48,
        height: 52,
      },
      lg: {
        width: 56,
        height: 60,
      },
    },
    focused: {
      true: {
        borderColor: "$focusRing",
        outlineColor: "$focusRing",
        outlineStyle: "solid",
        outlineWidth: 2,
        outlineOffset: 1,
      },
    },
    invalid: {
      true: {
        borderColor: "$danger",
      },
    },
    disabled: {
      true: {
        opacity: 0.6,
        backgroundColor: "$muted",
      },
    },
  } as const,
  defaultVariants: {
    controlSize: "md",
  },
});

const otpFontSizeMap: Record<OTPInputScale, "$4" | "$5" | "$6"> = {
  sm: "$4",
  md: "$5",
  lg: "$6",
};

export interface OTPInputProps
  extends Omit<GetProps<typeof XStack>, "children" | "onChange"> {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  numericOnly?: boolean;
  secureTextEntry?: boolean;
  invalid?: boolean;
  disabled?: boolean;
  controlSize?: OTPInputScale;
  autoFocus?: boolean;
  inputProps?: Omit<
    InputProps,
    | "value"
    | "defaultValue"
    | "onChangeText"
    | "maxLength"
    | "disabled"
    | "invalid"
  >;
}

/**
 * Multi-digit verification code input backed by a single overlaid Input so
 * SMS autofill (iOS oneTimeCode / Android sms-otp), paste, and backspace work
 * consistently across iOS, Android, and web.
 */
export function OTPInput({
  length = 6,
  value,
  defaultValue = "",
  onValueChange,
  onComplete,
  numericOnly = true,
  secureTextEntry = false,
  invalid = false,
  disabled = false,
  controlSize = "md",
  autoFocus = false,
  "aria-label": ariaLabel = "One-time verification code",
  inputProps,
  gap = "$2",
  ...rest
}: OTPInputProps) {
  const safeLength = Math.max(1, Math.floor(length));
  const [internalValue, setInternalValue] = useState(() =>
    sanitize(defaultValue, safeLength, numericOnly),
  );
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<any>(null);

  const isControlled = value !== undefined;
  const currentValue = sanitize(
    isControlled ? value : internalValue,
    safeLength,
    numericOnly,
  );
  const activeIndex = Math.min(currentValue.length, safeLength - 1);

  const handleChangeText = (raw: string) => {
    if (disabled) return;
    const next = sanitize(raw, safeLength, numericOnly);
    if (!isControlled) {
      setInternalValue(next);
    }
    onValueChange?.(next);
    if (next.length === safeLength && next !== currentValue) {
      onComplete?.(next);
    }
  };

  return (
    <XStack
      position="relative"
      alignSelf="flex-start"
      gap={gap}
      onPress={() => {
        if (!disabled) {
          inputRef.current?.focus?.();
        }
      }}
      {...rest}
    >
      {Array.from({ length: safeLength }).map((_, index) => {
        const char = currentValue[index] ?? "";
        const display = char ? (secureTextEntry ? "•" : char) : "";
        return (
          <OTPSlot
            key={index}
            controlSize={controlSize}
            focused={isFocused && !disabled && index === activeIndex}
            invalid={invalid}
            disabled={disabled}
            aria-hidden
          >
            <Text
              fontFamily="$mono"
              fontSize={otpFontSizeMap[controlSize]}
              lineHeight={otpFontSizeMap[controlSize]}
              fontWeight="700"
              color={invalid ? "$danger" : "$color"}
            >
              {display}
            </Text>
          </OTPSlot>
        );
      })}
      <Input
        ref={inputRef}
        value={currentValue}
        onChangeText={handleChangeText}
        onFocus={(event: any) => {
          setIsFocused(true);
          inputProps?.onFocus?.(event);
        }}
        onBlur={(event: any) => {
          setIsFocused(false);
          inputProps?.onBlur?.(event);
        }}
        maxLength={safeLength}
        disabled={disabled}
        invalid={invalid}
        autoFocus={autoFocus}
        autoComplete={isAndroid ? "sms-otp" : "one-time-code"}
        importantForAutofill="yes"
        inputMode={numericOnly ? "numeric" : "text"}
        keyboardType={numericOnly ? "number-pad" : "default"}
        textContentType="oneTimeCode"
        secureTextEntry={secureTextEntry}
        aria-label={ariaLabel}
        aria-invalid={invalid}
        position="absolute"
        top={0}
        right={0}
        bottom={0}
        left={0}
        width="100%"
        height="100%"
        opacity={0}
        zIndex="$1"
        {...inputProps}
      />
    </XStack>
  );
}

function sanitize(raw: string, maxLength: number, numericOnly: boolean): string {
  const cleaned = numericOnly ? raw.replace(/\D+/g, "") : raw;
  return cleaned.slice(0, maxLength);
}
