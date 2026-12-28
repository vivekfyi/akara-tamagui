import type { ReactNode } from "react";
import { YStack, type YStackProps } from "./layout";
import { Text } from "./text";

export interface EmptyStateProps extends Omit<YStackProps, "title"> {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  children,
  padding = "$6",
  gap = "$3",
  alignItems = "center",
  justifyContent = "center",
  ...rest
}: EmptyStateProps) {
  return (
    <YStack
      padding={padding}
      gap={gap}
      alignItems={alignItems}
      justifyContent={justifyContent}
      {...rest}
    >
      {icon}
      <YStack alignItems="center" gap="$1" maxWidth={360}>
        {typeof title === "string" || typeof title === "number" ? (
          <Text variant="heading" textAlign="center">
            {title}
          </Text>
        ) : (
          title
        )}
        {description !== undefined &&
          description !== null &&
          (typeof description === "string" ||
          typeof description === "number" ? (
            <Text variant="muted" textAlign="center">
              {description}
            </Text>
          ) : (
            description
          ))}
      </YStack>
      {children}
      {action}
    </YStack>
  );
}
