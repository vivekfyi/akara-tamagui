import { View, isWeb, styled, type GetProps } from "@tamagui/core";
import { useEffect, type ReactNode } from "react";
import { XStack, YStack } from "./layout";
import { Text } from "./text";

const SheetBackdrop = styled(View, {
  name: "StarterSheetBackdrop",
  position: "absolute",
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  zIndex: "$1000",
  backgroundColor: "$overlay",
  justifyContent: "flex-end",
  alignItems: "center",
  "$platform-web": {
    position: "fixed" as any,
  },
});

const SheetPanel = styled(YStack, {
  name: "StarterSheetPanel",
  width: "100%",
  maxWidth: 640,
  maxHeight: "88%",
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderWidth: 1,
  borderBottomWidth: 0,
  borderTopLeftRadius: "$6",
  borderTopRightRadius: "$6",
  paddingHorizontal: "$5",
  paddingTop: "$3",
  paddingBottom: "$6",
  gap: "$4",
  shadowColor: "$shadowColor",
  shadowOffset: { width: 0, height: -8 },
  shadowOpacity: 1,
  shadowRadius: 32,
});

export interface SheetProps
  extends Omit<GetProps<typeof SheetPanel>, "children" | "title"> {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  showHandle?: boolean;
  dismissOnBackdrop?: boolean;
  dismissOnEscape?: boolean;
  children?: ReactNode;
}

/**
 * Lightweight bottom-sheet overlay with zero extra native dependencies.
 * For gesture-driven native snap points, swap in @tamagui/sheet or
 * @gorhom/bottom-sheet in your consuming app.
 */
export function Sheet({
  open,
  onOpenChange,
  title,
  description,
  footer,
  showHandle = true,
  dismissOnBackdrop = true,
  dismissOnEscape = true,
  children,
  onPress,
  ...rest
}: SheetProps) {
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
    <SheetBackdrop
      onPress={() => {
        if (dismissOnBackdrop) {
          onOpenChange?.(false);
        }
      }}
    >
      <SheetPanel
        role="dialog"
        aria-modal
        onPress={(event: any) => {
          event?.stopPropagation?.();
          onPress?.(event);
        }}
        {...rest}
      >
        {showHandle && (
          <View
            alignSelf="center"
            width={40}
            height={4}
            borderRadius="$full"
            backgroundColor="$borderColorHover"
            aria-hidden
          />
        )}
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
      </SheetPanel>
    </SheetBackdrop>
  );
}
