import { View, isWeb, styled, type GetProps } from "@tamagui/core";
import { useEffect, useState, type ReactNode } from "react";
import type { OverlayInsets, OverlayModalRenderProps } from "./dialog";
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

function toFractionPercent(fraction: number | undefined): `${number}%` | undefined {
  if (fraction === undefined || Number.isNaN(fraction)) return undefined;
  const clamped = Math.min(1, Math.max(0.1, fraction));
  return `${Math.round(clamped * 100)}%`;
}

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
  /** Makes the body region scrollable while keeping the header and footer sticky. */
  scrollable?: boolean;
  /** Minimum sheet height as a fraction of the viewport (0.1 to 1). */
  minHeightFraction?: number;
  /** Maximum sheet height as a fraction of the viewport (0.1 to 1). */
  maxHeightFraction?: number;
  /** Optional snap point height fractions cycled when pressing the handle. */
  snapPoints?: number[];
  /** Starting index inside `snapPoints`. */
  initialSnapIndex?: number;
  /** Fired when the active snap point changes. */
  onSnapChange?: (index: number, fraction: number) => void;
  /** Optional safe-area insets applied to the sheet panel. */
  safeAreaInsets?: OverlayInsets;
  /** Optional modal/portal wrapper (e.g. React Native <Modal> via akara-tamagui/native). */
  renderModal?: (props: OverlayModalRenderProps) => ReactNode;
  /** Optional scroll view wrapper for native scrollable bodies. */
  renderScrollView?: (props: { children: ReactNode }) => ReactNode;
  children?: ReactNode;
}

/**
 * Lightweight bottom-sheet overlay with zero extra native dependencies.
 * For native OS-level <Modal> portals, Android hardware-back support, and
 * React Native <ScrollView>, import `NativeSheet` from `akara-tamagui/native`.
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
  scrollable = false,
  minHeightFraction,
  maxHeightFraction = 0.88,
  snapPoints,
  initialSnapIndex = 0,
  onSnapChange,
  safeAreaInsets,
  renderModal,
  renderScrollView,
  children,
  onPress,
  ...rest
}: SheetProps) {
  const validSnaps = snapPoints && snapPoints.length > 0 ? snapPoints : undefined;
  const [snapIndex, setSnapIndex] = useState(() =>
    validSnaps
      ? Math.min(validSnaps.length - 1, Math.max(0, initialSnapIndex))
      : 0,
  );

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

  const handleRequestClose = () => {
    onOpenChange?.(false);
  };

  const activeSnapFraction = validSnaps ? validSnaps[snapIndex] : undefined;
  const minHeight = toFractionPercent(minHeightFraction);
  const maxHeight = toFractionPercent(maxHeightFraction);
  const height = toFractionPercent(activeSnapFraction);

  const cycleSnap = () => {
    if (!validSnaps || validSnaps.length < 2) return;
    const nextIndex = (snapIndex + 1) % validSnaps.length;
    setSnapIndex(nextIndex);
    onSnapChange?.(nextIndex, validSnaps[nextIndex]);
  };

  const body = scrollable ? (
    renderScrollView ? (
      <View flexShrink={1} minHeight={0}>
        {renderScrollView({ children })}
      </View>
    ) : (
      <YStack
        flexShrink={1}
        minHeight={0}
        gap="$3"
        $platform-web={{ overflowY: "auto" as any }}
      >
        {children}
      </YStack>
    )
  ) : (
    children
  );

  const overlay = (
    <SheetBackdrop
      paddingLeft={safeAreaInsets?.left}
      paddingRight={safeAreaInsets?.right}
      onPress={() => {
        if (dismissOnBackdrop) {
          handleRequestClose();
        }
      }}
    >
      <SheetPanel
        role="dialog"
        aria-modal
        minHeight={minHeight}
        maxHeight={maxHeight}
        height={height}
        paddingBottom={
          safeAreaInsets?.bottom !== undefined ? safeAreaInsets.bottom + 24 : undefined
        }
        onPress={(event: any) => {
          event?.stopPropagation?.();
          onPress?.(event);
        }}
        {...rest}
      >
        {showHandle && (
          <View
            alignSelf="center"
            paddingVertical="$1"
            paddingHorizontal="$4"
            role={validSnaps && validSnaps.length > 1 ? "button" : undefined}
            aria-label={
              validSnaps && validSnaps.length > 1 ? "Resize sheet" : undefined
            }
            $platform-web={
              validSnaps && validSnaps.length > 1
                ? { cursor: "pointer" }
                : undefined
            }
            onPress={validSnaps && validSnaps.length > 1 ? cycleSnap : undefined}
          >
            <View
              width={40}
              height={4}
              borderRadius="$full"
              backgroundColor="$borderColorHover"
              aria-hidden
            />
          </View>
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
        {body}
        {footer !== undefined && footer !== null && (
          <XStack
            justifyContent="flex-end"
            alignItems="center"
            gap="$2"
            flexShrink={0}
          >
            {footer}
          </XStack>
        )}
      </SheetPanel>
    </SheetBackdrop>
  );

  if (renderModal) {
    return (
      <>
        {renderModal({
          visible: open,
          onRequestClose: handleRequestClose,
          children: overlay,
        })}
      </>
    );
  }

  return overlay;
}
