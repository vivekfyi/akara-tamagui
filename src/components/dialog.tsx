import { View, isWeb, styled, type GetProps } from "@tamagui/core";
import { useEffect, type ReactNode } from "react";
import { XStack, YStack } from "./layout";
import { Text } from "./text";

const DialogBackdrop = styled(View, {
  name: "StarterDialogBackdrop",
  position: "absolute",
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  zIndex: "$1000",
  backgroundColor: "$overlay",
  alignItems: "center",
  justifyContent: "center",
  padding: "$4",
  "$platform-web": {
    position: "fixed" as any,
  },
});

const DialogPanel = styled(YStack, {
  name: "StarterDialogPanel",
  width: "100%",
  maxWidth: 440,
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderWidth: 1,
  borderRadius: "$4",
  padding: "$5",
  gap: "$4",
  shadowColor: "$shadowColor",
  shadowOffset: { width: 0, height: 16 },
  shadowOpacity: 1,
  shadowRadius: 40,
});

export interface DialogProps
  extends Omit<GetProps<typeof DialogPanel>, "children" | "title"> {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  dismissOnBackdrop?: boolean;
  dismissOnEscape?: boolean;
  children?: ReactNode;
}

/**
 * Lightweight themed modal overlay with zero extra native dependencies.
 * On native apps needing OS-level portals or hardware back-button handling,
 * render inside React Native's <Modal> or adopt @tamagui/dialog.
 */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  footer,
  dismissOnBackdrop = true,
  dismissOnEscape = true,
  children,
  onPress,
  ...rest
}: DialogProps) {
  useEffect(() => {
    if (!isWeb || !open || !dismissOnEscape || !onOpenChange) return;
    if (typeof window === "undefined") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, dismissOnEscape, onOpenChange]);

  if (!open) {
    return null;
  }

  return (
    <DialogBackdrop
      onPress={() => {
        if (dismissOnBackdrop) {
          onOpenChange?.(false);
        }
      }}
    >
      <DialogPanel
        role="dialog"
        aria-modal
        onPress={(event: any) => {
          event?.stopPropagation?.();
          onPress?.(event);
        }}
        {...rest}
      >
        {(title !== undefined || description !== undefined) && (
          <YStack gap="$1">
            {title !== undefined &&
              title !== null &&
              (typeof title === "string" || typeof title === "number" ? (
                <Text variant="heading">{title}</Text>
              ) : (
                title
              ))}
            {description !== undefined &&
              description !== null &&
              (typeof description === "string" ||
              typeof description === "number" ? (
                <Text variant="muted">{description}</Text>
              ) : (
                description
              ))}
          </YStack>
        )}
        {children}
        {footer !== undefined && footer !== null && (
          <XStack justifyContent="flex-end" alignItems="center" gap="$2">
            {footer}
          </XStack>
        )}
      </DialogPanel>
    </DialogBackdrop>
  );
}
