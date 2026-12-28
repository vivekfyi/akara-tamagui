import { styled, type GetProps } from "@tamagui/core";
import type { ReactNode } from "react";
import { XStack, YStack, type YStackProps } from "./layout";
import { Text } from "./text";

export const Label = styled(Text, {
  name: "StarterLabel",
  render: "label",
  fontFamily: "$body",
  fontSize: "$3",
  fontWeight: "600",
  lineHeight: "$3",
  color: "$color",
  variants: {
    invalid: {
      true: {
        color: "$danger",
      },
    },
    disabled: {
      true: {
        opacity: 0.6,
      },
    },
  } as const,
});

export type LabelProps = GetProps<typeof Label>;

export interface FieldProps extends Omit<YStackProps, "children"> {
  label?: ReactNode;
  labelProps?: Omit<LabelProps, "children">;
  htmlFor?: string;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  children: ReactNode;
}

export function Field({
  label,
  labelProps,
  htmlFor,
  hint,
  error,
  required,
  disabled,
  children,
  gap = "$2",
  ...rest
}: FieldProps) {
  const hasError = Boolean(error);

  return (
    <YStack gap={gap} {...rest}>
      {label !== undefined && label !== null && (
        <XStack alignItems="center" gap="$1">
          <Label
            htmlFor={htmlFor}
            invalid={hasError}
            disabled={disabled}
            {...labelProps}
          >
            {label}
          </Label>
          {required && (
            <Text
              variant="label"
              tone="danger"
              aria-hidden
              opacity={disabled ? 0.6 : 1}
            >
              *
            </Text>
          )}
        </XStack>
      )}
      {children}
      {hasError ? (
        <Text variant="caption" tone="danger" role="alert">
          {error}
        </Text>
      ) : hint !== undefined && hint !== null ? (
        <Text variant="caption" tone="muted" opacity={disabled ? 0.6 : 1}>
          {hint}
        </Text>
      ) : null}
    </YStack>
  );
}
