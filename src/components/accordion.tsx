import { styled, withStaticProperties, type GetProps } from "@tamagui/core";
import { createContext, useContext, useState, type ReactNode } from "react";
import { XStack, YStack } from "./layout";
import { Text } from "./text";

export type AccordionType = "single" | "multiple";

interface AccordionContextValue {
  type: AccordionType;
  openValues: string[];
  toggle: (value: string) => void;
  disabled: boolean;
}

interface AccordionItemContextValue {
  value: string;
  isOpen: boolean;
  disabled: boolean;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);
const AccordionItemContext = createContext<AccordionItemContextValue | null>(
  null,
);

const AccordionRootFrame = styled(YStack, {
  name: "StarterAccordion",
  width: "100%",
  borderWidth: 1,
  borderColor: "$borderColor",
  borderRadius: "$4",
  backgroundColor: "$surface",
  overflow: "hidden",
});

const AccordionItemFrame = styled(YStack, {
  name: "StarterAccordionItem",
  borderBottomWidth: 1,
  borderBottomColor: "$borderColor",
  variants: {
    last: {
      true: {
        borderBottomWidth: 0,
      },
    },
  } as const,
});

const AccordionTriggerFrame = styled(XStack, {
  name: "StarterAccordionTrigger",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "$3",
  paddingHorizontal: "$4",
  paddingVertical: "$3",
  minHeight: 48,
  backgroundColor: "transparent",
  "$platform-web": {
    cursor: "pointer",
  },
  hoverStyle: {
    backgroundColor: "$muted",
  },
  pressStyle: {
    backgroundColor: "$mutedHover",
  },
  focusVisibleStyle: {
    outlineColor: "$focusRing",
    outlineStyle: "solid",
    outlineWidth: 2,
    outlineOffset: -2,
  },
  variants: {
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

export interface AccordionProps
  extends Omit<GetProps<typeof AccordionRootFrame>, "defaultValue"> {
  type?: AccordionType;
  /** Controlled open item value(s). Pass a string for `single` or string[] for `multiple`. */
  value?: string | string[];
  /** Uncontrolled initial open item value(s). */
  defaultValue?: string | string[];
  /** Called with the updated open item value(s). */
  onValueChange?: (value: string | string[]) => void;
  /** In `single` mode, allows collapsing the active item back to closed. Defaults to `true`. */
  collapsible?: boolean;
  disabled?: boolean;
  children: ReactNode;
}

export interface AccordionItemProps extends GetProps<typeof AccordionItemFrame> {
  value: string;
  disabled?: boolean;
  children: ReactNode;
}

export interface AccordionTriggerProps
  extends Omit<GetProps<typeof AccordionTriggerFrame>, "children"> {
  chevron?: ReactNode;
  children: ReactNode;
}

export interface AccordionContentProps extends GetProps<typeof YStack> {
  children: ReactNode;
}

function normalizeValues(input?: string | string[]): string[] {
  if (input === undefined) return [];
  return Array.isArray(input) ? input : [input];
}

function AccordionRoot({
  type = "single",
  value,
  defaultValue,
  onValueChange,
  collapsible = true,
  disabled = false,
  children,
  ...rest
}: AccordionProps) {
  const [internalValues, setInternalValues] = useState<string[]>(() =>
    normalizeValues(defaultValue),
  );
  const isControlled = value !== undefined;
  const openValues = isControlled ? normalizeValues(value) : internalValues;

  const toggle = (itemValue: string) => {
    if (disabled) return;
    const isOpen = openValues.includes(itemValue);
    let next: string[];

    if (type === "single") {
      if (isOpen) {
        next = collapsible ? [] : openValues;
      } else {
        next = [itemValue];
      }
    } else {
      next = isOpen
        ? openValues.filter((v) => v !== itemValue)
        : [...openValues, itemValue];
    }

    if (!isControlled) {
      setInternalValues(next);
    }
    onValueChange?.(type === "single" ? (next[0] ?? "") : next);
  };

  return (
    <AccordionContext.Provider value={{ type, openValues, toggle, disabled }}>
      <AccordionRootFrame {...rest}>{children}</AccordionRootFrame>
    </AccordionContext.Provider>
  );
}

function AccordionItem({
  value,
  disabled: itemDisabled = false,
  last,
  children,
  ...rest
}: AccordionItemProps) {
  const ctx = useContext(AccordionContext);
  if (!ctx) {
    throw new Error("Accordion.Item must be rendered inside Accordion.");
  }

  const isOpen = ctx.openValues.includes(value);
  const disabled = ctx.disabled || itemDisabled;

  return (
    <AccordionItemContext.Provider value={{ value, isOpen, disabled }}>
      <AccordionItemFrame last={last} {...rest}>
        {children}
      </AccordionItemFrame>
    </AccordionItemContext.Provider>
  );
}

function AccordionTrigger({
  chevron,
  children,
  onKeyDown,
  ...rest
}: AccordionTriggerProps) {
  const accordion = useContext(AccordionContext);
  const item = useContext(AccordionItemContext);
  if (!accordion || !item) {
    throw new Error(
      "Accordion.Trigger must be rendered inside Accordion.Item.",
    );
  }

  const activate = () => {
    if (item.disabled) return;
    accordion.toggle(item.value);
  };

  const handleKeyDown: NonNullable<AccordionTriggerProps["onKeyDown"]> = (
    event,
  ) => {
    onKeyDown?.(event);
    if (event?.defaultPrevented) return;
    if (event?.key === " " || event?.key === "Enter") {
      event.preventDefault?.();
      activate();
    }
  };

  return (
    <AccordionTriggerFrame
      role="button"
      aria-expanded={item.isOpen}
      aria-disabled={item.disabled}
      tabIndex={item.disabled ? -1 : 0}
      disabled={item.disabled}
      onPress={activate}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {typeof children === "string" || typeof children === "number" ? (
        <Text variant="body" fontWeight="600" flex={1}>
          {children}
        </Text>
      ) : (
        children
      )}
      {chevron ?? (
        <Text variant="muted" fontSize="$2" aria-hidden>
          {item.isOpen ? "▾" : "▸"}
        </Text>
      )}
    </AccordionTriggerFrame>
  );
}

function AccordionContent({
  children,
  paddingHorizontal = "$4",
  paddingBottom = "$4",
  ...rest
}: AccordionContentProps) {
  const item = useContext(AccordionItemContext);
  if (!item) {
    throw new Error(
      "Accordion.Content must be rendered inside Accordion.Item.",
    );
  }

  if (!item.isOpen) {
    return null;
  }

  return (
    <YStack
      role="region"
      paddingHorizontal={paddingHorizontal}
      paddingBottom={paddingBottom}
      {...rest}
    >
      {typeof children === "string" || typeof children === "number" ? (
        <Text variant="muted">{children}</Text>
      ) : (
        children
      )}
    </YStack>
  );
}

/**
 * Compound disclosure component (`Accordion`, `Accordion.Item`,
 * `Accordion.Trigger`, `Accordion.Content`) supporting single and multiple
 * expanded sections.
 */
export const Accordion = withStaticProperties(AccordionRoot, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
});
