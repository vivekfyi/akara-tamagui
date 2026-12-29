import { View, styled, type GetProps } from "@tamagui/core";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { XStack, YStack } from "./layout";
import { Text } from "./text";

export type ToastTone = "neutral" | "info" | "success" | "warning" | "danger";
export type ToastPosition = "top" | "bottom";

const ToastFrame = styled(XStack, {
  name: "StarterToast",
  width: "100%",
  maxWidth: 420,
  alignItems: "flex-start",
  gap: "$3",
  borderRadius: "$3",
  borderWidth: 1,
  paddingHorizontal: "$4",
  paddingVertical: "$3",
  shadowColor: "$shadowColor",
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 1,
  shadowRadius: 24,
  variants: {
    tone: {
      neutral: {
        backgroundColor: "$surface",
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
    tone: "neutral",
  },
});

const toastInkMap: Record<ToastTone, string> = {
  neutral: "$color",
  info: "$info",
  success: "$success",
  warning: "$warning",
  danger: "$danger",
};

export interface ToastProps extends Omit<GetProps<typeof ToastFrame>, "children"> {
  tone?: ToastTone;
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
}

export function Toast({
  tone = "neutral",
  title,
  description,
  icon,
  action,
  onDismiss,
  dismissLabel = "Dismiss",
  role,
  ...rest
}: ToastProps) {
  const defaultRole = tone === "danger" || tone === "warning" ? "alert" : "status";
  const ink = toastInkMap[tone];

  return (
    <ToastFrame tone={tone} role={role ?? defaultRole} {...rest}>
      {icon}
      <YStack flex={1} gap={2} minWidth={0}>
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
      </YStack>
      {action}
      {onDismiss && (
        <View
          role="button"
          aria-label={dismissLabel}
          tabIndex={0}
          paddingHorizontal="$1"
          borderRadius="$2"
          $platform-web={{ cursor: "pointer" }}
          onPress={onDismiss}
          onKeyDown={(event: any) => {
            if (event?.key === " " || event?.key === "Enter") {
              event.preventDefault?.();
              onDismiss();
            }
          }}
        >
          <Text variant="label" color={ink}>
            ×
          </Text>
        </View>
      )}
    </ToastFrame>
  );
}

export interface ToastOptions extends Omit<ToastProps, "onDismiss"> {
  id?: string;
  /** Auto-dismiss delay in ms. Set to 0 to keep open until dismissed. */
  duration?: number;
}

interface ToastEntry extends ToastOptions {
  id: string;
}

interface ToastContextValue {
  toasts: ToastEntry[];
  show: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
  clear: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside <ToastProvider>.");
  }
  return context;
}

export interface ToastProviderProps {
  children: ReactNode;
  position?: ToastPosition;
  maxVisible?: number;
  defaultDuration?: number;
  /** Extra top offset in pixels (e.g. header / safe-area inset). */
  topOffset?: number;
  /** Extra bottom offset in pixels (e.g. tab bar / safe-area inset). */
  bottomOffset?: number;
  /** Optional portal/overlay wrapper (e.g. FullWindowOverlay or root siblings on native). */
  renderPortal?: (children: ReactNode) => ReactNode;
}

export function ToastProvider({
  children,
  position = "bottom",
  maxVisible = 3,
  defaultDuration = 4000,
  topOffset = 0,
  bottomOffset = 0,
  renderPortal,
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const counterRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clear = useCallback(() => {
    for (const timer of timersRef.current.values()) {
      clearTimeout(timer);
    }
    timersRef.current.clear();
    setToasts([]);
  }, []);

  const show = useCallback(
    (options: ToastOptions) => {
      counterRef.current += 1;
      const id = options.id ?? `akara-toast-${counterRef.current}`;
      const duration = options.duration ?? defaultDuration;

      const existingTimer = timersRef.current.get(id);
      if (existingTimer) {
        clearTimeout(existingTimer);
        timersRef.current.delete(id);
      }

      setToasts((prev) => {
        const filtered = prev.filter((item) => item.id !== id);
        return [...filtered, { ...options, id }].slice(-maxVisible);
      });

      if (duration > 0) {
        const timer = setTimeout(() => dismiss(id), duration);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [defaultDuration, dismiss, maxVisible],
  );

  useEffect(() => {
    return () => {
      for (const timer of timersRef.current.values()) {
        clearTimeout(timer);
      }
      timersRef.current.clear();
    };
  }, []);

  const toastLayer =
    toasts.length > 0 ? (
      <YStack
        position="absolute"
        left={0}
        right={0}
        top={position === "top" ? 16 + topOffset : undefined}
        bottom={position === "bottom" ? 16 + bottomOffset : undefined}
        paddingHorizontal="$4"
        gap="$2"
        alignItems="center"
        zIndex="$1000"
        pointerEvents="box-none"
        $platform-web={{ position: "fixed" as any }}
      >
        {toasts.map(({ id, duration: _duration, ...toastProps }) => (
          <Toast
            key={id}
            {...toastProps}
            onDismiss={() => dismiss(id)}
          />
        ))}
      </YStack>
    ) : null;

  return (
    <ToastContext.Provider value={{ toasts, show, dismiss, clear }}>
      {children}
      {toastLayer && (renderPortal ? renderPortal(toastLayer) : toastLayer)}
    </ToastContext.Provider>
  );
}
