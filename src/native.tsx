import { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  ActivityIndicator,
  Animated,
  Modal,
  ScrollView,
} from "react-native";
import { AlertDialog, type AlertDialogProps } from "./components/alert-dialog";
import { ContextMenu, type ContextMenuProps } from "./components/context-menu";
import {
  Dialog,
  type DialogProps,
  type OverlayModalRenderProps,
} from "./components/dialog";
import { Select, type SelectProps } from "./components/select";
import { Sheet, type SheetProps } from "./components/sheet";
import { Skeleton, type SkeletonProps } from "./components/skeleton";
import {
  useSpinnerColor,
  type SpinnerSize,
  type SpinnerTone,
} from "./components/spinner";

function renderFadeModal({
  visible,
  onRequestClose,
  children,
}: OverlayModalRenderProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onRequestClose}
    >
      {children}
    </Modal>
  );
}

function renderSlideModal({
  visible,
  onRequestClose,
  children,
}: OverlayModalRenderProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onRequestClose}
    >
      {children}
    </Modal>
  );
}

function renderNativeScrollView({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ gap: 12 }}
    >
      {children}
    </ScrollView>
  );
}

/**
 * Dialog rendered inside React Native's native `<Modal>` with Android
 * hardware-back dismissal via `onRequestClose`.
 */
export function NativeDialog(props: DialogProps) {
  return <Dialog renderModal={props.renderModal ?? renderFadeModal} {...props} />;
}

/**
 * AlertDialog rendered inside React Native's native `<Modal>` with Android
 * hardware-back dismissal via `onRequestClose`.
 */
export function NativeAlertDialog(props: AlertDialogProps) {
  return (
    <AlertDialog renderModal={props.renderModal ?? renderFadeModal} {...props} />
  );
}

/**
 * Sheet rendered inside React Native's native `<Modal>` with slide animation,
 * Android hardware-back support, and a native `<ScrollView>` body.
 */
export function NativeSheet(props: SheetProps) {
  return (
    <Sheet
      renderModal={props.renderModal ?? renderSlideModal}
      renderScrollView={props.renderScrollView ?? renderNativeScrollView}
      {...props}
    />
  );
}

/**
 * Select defaulting to `presentation="sheet"` backed by React Native `<Modal>`
 * and `<ScrollView>` so dropdown menus never clip inside scroll containers.
 */
export function NativeSelect<Value extends string = string>({
  presentation = "sheet",
  sheetProps,
  ...rest
}: SelectProps<Value>) {
  return (
    <Select
      presentation={presentation}
      sheetProps={{
        renderModal: renderSlideModal,
        renderScrollView: renderNativeScrollView,
        ...sheetProps,
      }}
      {...rest}
    />
  );
}

/**
 * ContextMenu defaulting to `presentation="sheet"` backed by React Native
 * `<Modal>` and `<ScrollView>` for unclipped native action sheets.
 */
export function NativeContextMenu({
  presentation = "sheet",
  sheetProps,
  ...rest
}: ContextMenuProps) {
  return (
    <ContextMenu
      presentation={presentation}
      sheetProps={{
        renderModal: renderSlideModal,
        renderScrollView: renderNativeScrollView,
        ...sheetProps,
      }}
      {...rest}
    />
  );
}

/**
 * Skeleton with a native `Animated.loop` pulse respecting
 * `AccessibilityInfo.isReduceMotionEnabled()`.
 */
export function NativeSkeleton({ animated = false, ...rest }: SkeletonProps) {
  const opacity = useRef(new Animated.Value(1)).current;
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled?.()
      .then((enabled) => {
        if (mounted) setReduceMotion(Boolean(enabled));
      })
      .catch(() => {});

    const subscription = AccessibilityInfo.addEventListener?.(
      "reduceMotionChanged",
      (enabled) => setReduceMotion(Boolean(enabled)),
    );

    return () => {
      mounted = false;
      subscription?.remove?.();
    };
  }, []);

  useEffect(() => {
    if (!animated || reduceMotion) {
      opacity.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.45,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 750,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [animated, reduceMotion, opacity]);

  return (
    <Animated.View style={{ opacity }}>
      <Skeleton {...rest} />
    </Animated.View>
  );
}

export interface NativeSpinnerProps {
  controlSize?: SpinnerSize;
  tone?: SpinnerTone;
  color?: string;
  "aria-label"?: string;
}

/**
 * Native OS `ActivityIndicator` themed with Akara tokens.
 */
export function NativeSpinner({
  controlSize = "md",
  tone = "primary",
  color,
  "aria-label": ariaLabel = "Loading",
}: NativeSpinnerProps) {
  const resolvedColor = useSpinnerColor(tone, color);

  return (
    <ActivityIndicator
      size={controlSize === "lg" ? "large" : "small"}
      color={resolvedColor}
      accessibilityLabel={ariaLabel}
    />
  );
}
