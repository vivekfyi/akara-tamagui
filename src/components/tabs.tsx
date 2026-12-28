import {
  View,
  styled,
  withStaticProperties,
  type GetProps,
} from "@tamagui/core";
import { createContext, useContext, useState, type ReactNode } from "react";
import { XStack, YStack, type XStackProps, type YStackProps } from "./layout";
import { Text } from "./text";

export type TabsVariant = "underline" | "segmented";

interface TabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
  variant: TabsVariant;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext(componentName: string): TabsContextValue {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error(`${componentName} must be used inside <Tabs>.`);
  }
  return context;
}

export interface TabsProps extends Omit<YStackProps, "defaultValue"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: TabsVariant;
}

function TabsRoot({
  value,
  defaultValue = "",
  onValueChange,
  variant = "underline",
  gap = "$3",
  children,
  ...rest
}: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;

  const handleValueChange = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  };

  return (
    <TabsContext.Provider
      value={{ value: activeValue, onValueChange: handleValueChange, variant }}
    >
      <YStack gap={gap} {...rest}>
        {children}
      </YStack>
    </TabsContext.Provider>
  );
}

const TabsListFrame = styled(XStack, {
  name: "StarterTabsList",
  alignItems: "center",
  variants: {
    variant: {
      underline: {
        borderBottomWidth: 1,
        borderColor: "$borderColor",
        gap: "$4",
      },
      segmented: {
        backgroundColor: "$muted",
        borderRadius: "$3",
        padding: "$1",
        gap: "$1",
      },
    },
  } as const,
  defaultVariants: {
    variant: "underline",
  },
});

export interface TabsListProps extends Omit<XStackProps, "variant"> {}

function TabsList({ children, ...rest }: TabsListProps) {
  const { variant } = useTabsContext("Tabs.List");
  return (
    <TabsListFrame variant={variant} role="tablist" {...rest}>
      {children}
    </TabsListFrame>
  );
}

const TabTriggerFrame = styled(View, {
  name: "StarterTabsTab",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "row",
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
    appearance: {
      "underline-active": {
        paddingVertical: "$3",
        paddingHorizontal: "$1",
        borderBottomWidth: 2,
        marginBottom: -1,
        borderColor: "$primary",
      },
      "underline-inactive": {
        paddingVertical: "$3",
        paddingHorizontal: "$1",
        borderBottomWidth: 2,
        marginBottom: -1,
        borderColor: "transparent",
        hoverStyle: {
          borderColor: "$borderColorHover",
        },
      },
      "segmented-active": {
        flex: 1,
        paddingVertical: "$2",
        paddingHorizontal: "$3",
        borderRadius: "$2",
        backgroundColor: "$surface",
        shadowColor: "$shadowColor",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 1,
        shadowRadius: 3,
        elevation: 1,
      },
      "segmented-inactive": {
        flex: 1,
        paddingVertical: "$2",
        paddingHorizontal: "$3",
        borderRadius: "$2",
        backgroundColor: "transparent",
        hoverStyle: {
          backgroundColor: "$mutedHover",
        },
      },
    },
    disabled: {
      true: {
        opacity: 0.5,
        pointerEvents: "none",
        "$platform-web": {
          cursor: "not-allowed",
        },
      },
    },
  } as const,
});

export interface TabsTabProps
  extends Omit<GetProps<typeof TabTriggerFrame>, "appearance"> {
  value: string;
  disabled?: boolean;
  children: ReactNode;
}

function TabsTab({
  value,
  disabled = false,
  children,
  onPress,
  onKeyDown,
  ...rest
}: TabsTabProps) {
  const { value: activeValue, onValueChange, variant } =
    useTabsContext("Tabs.Tab");
  const isActive = activeValue === value;
  const appearance = `${variant}-${isActive ? "active" : "inactive"}` as const;

  const select = (event?: any) => {
    if (disabled) return;
    onValueChange(value);
    onPress?.(event);
  };

  const handleKeyDown = (event: any) => {
    onKeyDown?.(event);
    if (event?.defaultPrevented) return;
    if (event?.key === " " || event?.key === "Enter") {
      event.preventDefault?.();
      select();
    }
  };

  const isPrimitiveChild =
    typeof children === "string" || typeof children === "number";

  return (
    <TabTriggerFrame
      appearance={appearance}
      disabled={disabled}
      role="tab"
      aria-selected={isActive}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onPress={select}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {isPrimitiveChild ? (
        <Text
          variant="label"
          color={isActive ? "$color" : "$mutedForeground"}
          numberOfLines={1}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </TabTriggerFrame>
  );
}

export interface TabsContentProps extends YStackProps {
  value: string;
  forceMount?: boolean;
}

function TabsContent({
  value,
  forceMount = false,
  children,
  ...rest
}: TabsContentProps) {
  const { value: activeValue } = useTabsContext("Tabs.Content");
  const isActive = activeValue === value;

  if (!isActive && !forceMount) {
    return null;
  }

  return (
    <YStack
      role="tabpanel"
      display={isActive ? "flex" : "none"}
      {...rest}
    >
      {children}
    </YStack>
  );
}

export const Tabs = withStaticProperties(TabsRoot, {
  List: TabsList,
  Tab: TabsTab,
  Content: TabsContent,
});
