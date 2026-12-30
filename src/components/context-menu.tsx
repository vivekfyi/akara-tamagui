import { View, isWeb, styled, type GetProps } from "@tamagui/core";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "./button";
import { Separator, YStack } from "./layout";
import { Sheet, type SheetProps } from "./sheet";
import { Text } from "./text";

export type ContextMenuAlign = "start" | "end";
export type ContextMenuPresentation = "inline" | "sheet";

export type ContextMenuItem =
  | {
      type?: "item";
      id?: string;
      label: string;
      icon?: ReactNode;
      destructive?: boolean;
      disabled?: boolean;
      onSelect?: () => void;
    }
  | {
      type: "separator";
      id?: string;
    };

const MenuPanel = styled(YStack, {
  name: "StarterContextMenu",
  position: "absolute",
  top: "100%",
  marginTop: "$1",
  minWidth: 180,
  zIndex: "$1000",
  backgroundColor: "$surface",
  borderColor: "$borderColor",
  borderWidth: 1,
  borderRadius: "$3",
  padding: "$1",
  gap: 2,
  shadowColor: "$shadowColor",
  shadowOffset: { width: 0, height: 12 },
  shadowOpacity: 1,
  shadowRadius: 28,
  variants: {
    align: {
      start: {
        left: 0,
      },
      end: {
        right: 0,
      },
    },
  } as const,
  defaultVariants: {
    align: "start",
  },
});

const MenuItemRow = styled(View, {
  name: "StarterContextMenuItem",
  flexDirection: "row",
  alignItems: "center",
  gap: "$2",
  paddingHorizontal: "$3",
  paddingVertical: "$2",
  borderRadius: "$2",
  "$platform-web": {
    cursor: "pointer",
  },
  focusVisibleStyle: {
    outlineColor: "$focusRing",
    outlineStyle: "solid",
    outlineWidth: 2,
    outlineOffset: -2,
  },
  variants: {
    destructive: {
      true: {
        hoverStyle: {
          backgroundColor: "$dangerSoft",
        },
        pressStyle: {
          backgroundColor: "$dangerSoft",
        },
      },
      false: {
        hoverStyle: {
          backgroundColor: "$muted",
        },
        pressStyle: {
          backgroundColor: "$mutedHover",
        },
      },
    },
    disabled: {
      true: {
        opacity: 0.45,
        pointerEvents: "none",
        "$platform-web": {
          cursor: "not-allowed",
        },
      },
    },
  } as const,
  defaultVariants: {
    destructive: false,
  },
});

export interface ContextMenuProps
  extends Omit<GetProps<typeof MenuPanel>, "children" | "title"> {
  trigger: ReactNode;
  items: ContextMenuItem[];
  /** Optional header title shown in sheet mode (or above inline items). */
  title?: ReactNode;
  /** Optional cancel button label (rendered in sheet mode footer). */
  cancelLabel?: ReactNode;
  /** Use "sheet" to avoid clipping inside native ScrollView/FlatList containers. */
  presentation?: ContextMenuPresentation;
  sheetProps?: Omit<SheetProps, "open" | "onOpenChange" | "children">;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: ContextMenuAlign;
}

/**
 * Trigger + floating menu with optional `presentation="sheet"` action-sheet
 * mode for native apps to avoid clipping inside scroll containers.
 */
export function ContextMenu({
  trigger,
  items,
  title,
  cancelLabel,
  presentation = "inline",
  sheetProps,
  open,
  defaultOpen = false,
  onOpenChange,
  align = "start",
  "aria-label": ariaLabel,
  ...rest
}: ContextMenuProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const setOpen = (next: boolean) => {
    if (!isControlled) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!isWeb || !isOpen || presentation === "sheet") return;
    if (typeof window === "undefined") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, presentation]);

  const menuItems = items.map((item, index) => {
    if (item.type === "separator") {
      return (
        <Separator
          key={item.id ?? `sep-${index}`}
          marginVertical="$1"
        />
      );
    }

    return (
      <MenuItemRow
        key={item.id ?? `${item.label}-${index}`}
        destructive={item.destructive}
        disabled={item.disabled}
        role="menuitem"
        aria-disabled={item.disabled}
        tabIndex={item.disabled ? -1 : 0}
        onPress={() => {
          if (item.disabled) return;
          item.onSelect?.();
          setOpen(false);
        }}
        onKeyDown={(event: any) => {
          if (item.disabled) return;
          if (event?.key === " " || event?.key === "Enter") {
            event.preventDefault?.();
            item.onSelect?.();
            setOpen(false);
          }
        }}
      >
        {item.icon}
        <Text
          variant="body"
          fontSize="$3"
          lineHeight="$3"
          color={item.destructive ? "$danger" : "$color"}
          numberOfLines={1}
        >
          {item.label}
        </Text>
      </MenuItemRow>
    );
  });

  return (
    <View
      position="relative"
      alignSelf="flex-start"
      zIndex={isOpen && presentation === "inline" ? "$1000" : undefined}
    >
      <View
        role="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        tabIndex={0}
        onPress={() => setOpen(!isOpen)}
        onKeyDown={(event: any) => {
          if (event?.key === " " || event?.key === "Enter") {
            event.preventDefault?.();
            setOpen(!isOpen);
          } else if (event?.key === "Escape") {
            setOpen(false);
          }
        }}
      >
        {trigger}
      </View>

      {isOpen && presentation === "inline" && (
        <MenuPanel align={align} role="menu" aria-label={ariaLabel} {...rest}>
          {title !== undefined && title !== null && (
            <View paddingHorizontal="$3" paddingVertical="$1">
              {typeof title === "string" || typeof title === "number" ? (
                <Text variant="caption" tone="muted" fontWeight="600">
                  {title}
                </Text>
              ) : (
                title
              )}
            </View>
          )}
          {menuItems}
        </MenuPanel>
      )}

      {presentation === "sheet" && (
        <Sheet
          open={isOpen}
          onOpenChange={setOpen}
          title={title ?? ariaLabel}
          scrollable
          footer={
            cancelLabel !== undefined && cancelLabel !== null ? (
              <Button
                tone="outline"
                controlSize="sm"
                fullWidth
                onPress={() => setOpen(false)}
              >
                {cancelLabel}
              </Button>
            ) : undefined
          }
          {...sheetProps}
        >
          <YStack role="menu" aria-label={ariaLabel} gap={2}>
            {menuItems}
          </YStack>
        </Sheet>
      )}
    </View>
  );
}
