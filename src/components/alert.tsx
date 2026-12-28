import { styled, type GetProps } from "@tamagui/core";
import type { ReactNode } from "react";
import { XStack, YStack } from "./layout";
import { Text } from "./text";

export type AlertTone = "info" | "success" | "warning" | "danger" | "neutral";

const AlertFrame = styled(XStack, {
  name: "StarterAlert",
  borderRadius: "$3",
  borderWidth: 1,
  paddingHorizontal: "$4",
  paddingVertical: "$3",
  gap: "$3",
  alignItems: "flex-start",
  variants: {
    tone: {
      neutral: {
        backgroundColor: "$muted",
        borderColor: "$borderColor",
      },
      info: {
        backgroundColor: "$infoSoft",
        borderColor: "$borderColor",
      },
      success: {
        backgroundColor: "$successSoft",
        borderColor: "$borderColor",
      },
      warning: {
        backgroundColor: "$warningSoft",
        borderColor: "$borderColor",
      },
      danger: {
        backgroundColor: "$dangerSoft",
        borderColor: "$danger",
      },
    },
  } as const,
  defaultVariants: {
    tone: "info",
  },
});

const alertInkMap: Record<AlertTone, string> = {
  neutral: "$color",
  info: "$info",
  success: "$success",
  warning: "$warning",
  danger: "$danger",
};

export interface AlertProps extends Omit<GetProps<typeof AlertFrame>, "children"> {
  tone?: AlertTone;
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
}

export function Alert({
  tone = "info",
  title,
  description,
  icon,
  action,
  children,
  role,
  ...rest
}: AlertProps) {
  const defaultRole = tone === "danger" || tone === "warning" ? "alert" : "status";
  const ink = alertInkMap[tone];

  return (
    <AlertFrame tone={tone} role={role ?? defaultRole} {...rest}>
      {icon}
      <YStack flex={1} gap="$1">
        {title !== undefined &&
          title !== null &&
          (typeof title === "string" || typeof title === "number" ? (
            <Text variant="label" color={ink}>
              {title}
            </Text>
          ) : (
            title
          ))}
        {description !== undefined &&
          description !== null &&
          (typeof description === "string" ||
          typeof description === "number" ? (
            <Text variant="body" fontSize="$3" lineHeight="$3" color={ink}>
              {description}
            </Text>
          ) : (
            description
          ))}
        {children}
      </YStack>
      {action}
    </AlertFrame>
  );
}
