import { View, styled, type GetProps } from "@tamagui/core";
import type { ReactNode } from "react";
import { Text } from "./text";

export type ChipTone = "default" | "accent";
export type ChipScale = "sm" | "md";

const ChipFrame = styled(View, {
  name: "StarterChip",
  alignSelf: "flex-start",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "$full",
  borderWidth: 1,
  gap: "$1",
  "$platform-web": {
    cursor: "pointer",
  },
  focusVisibleStyle: {
    outlineColor: "$focusRing",
    outlineStyle: "solid",
    outlineWidth: 2,
    outlineOffset: 2,
  },
  variants: {
    controlSize: {
      sm: {
        paddingHorizontal: "$2",
        paddingVertical: "$1",
        minHeight: 28,
      },
      md: {
        paddingHorizontal: "$3",
        paddingVertical: "$1",
        minHeight: 36,
      },
    },
    appearance: {
      "default-unselected": {
        backgroundColor: "$surface",
        borderColor: "$borderColor",
        hoverStyle: {
          backgroundColor: "$muted",
          borderColor: "$borderColorHover",
        },
        pressStyle: {
          backgroundColor: "$mutedHover",
        },
      },
      "default-selected": {
        backgroundColor: "$primary",
        borderColor: "$primary",
        hoverStyle: {
          backgroundColor: "$primaryHover",
          borderColor: "$primaryHover",
        },
        pressStyle: {
          backgroundColor: "$primaryPress",
          borderColor: "$primaryPress",
        },
      },
      "accent-unselected": {
        backgroundColor: "$muted",
        borderColor: "transparent",
        hoverStyle: {
          backgroundColor: "$mutedHover",
        },
        pressStyle: {
          backgroundColor: "$mutedPress",
        },
      },
      "accent-selected": {
        backgroundColor: "$accentSoft",
        borderColor: "$primary",
        hoverStyle: {
          backgroundColor: "$accentSoft",
        },
        pressStyle: {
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
  defaultVariants: {
    controlSize: "md",
    appearance: "default-unselected",
  },
});

const chipTextColorMap = {
  "default-unselected": "$color",
  "default-selected": "$primaryForeground",
  "accent-unselected": "$color",
  "accent-selected": "$accentInk",
} as const;

export interface ChipProps
  extends Omit<GetProps<typeof ChipFrame>, "appearance" | "children"> {
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  tone?: ChipTone;
  controlSize?: ChipScale;
  leading?: ReactNode;
  trailing?: ReactNode;
  onRemove?: () => void;
  removeLabel?: string;
  disabled?: boolean;
  children: ReactNode;
}

export function Chip({
  selected = false,
  onSelectedChange,
  onPress,
  tone = "default",
  controlSize = "md",
  leading,
  trailing,
  onRemove,
  removeLabel = "Remove",
  disabled = false,
  children,
  onKeyDown,
  role,
  tabIndex,
  ...rest
}: ChipProps) {
  const appearance = `${tone}-${selected ? "selected" : "unselected"}` as const;
  const textColor = chipTextColorMap[appearance];

  const activate = (event?: any) => {
    if (disabled) return;
    onSelectedChange?.(!selected);
    onPress?.(event);
  };

  const handleKeyDown = (event: any) => {
    onKeyDown?.(event);
    if (event?.defaultPrevented) return;
    if (event?.key === " " || event?.key === "Enter") {
      event.preventDefault?.();
      activate();
    }
  };

  const isPrimitiveChild =
    typeof children === "string" || typeof children === "number";

  return (
    <ChipFrame
      controlSize={controlSize}
      appearance={appearance}
      disabled={disabled}
      role={role ?? "button"}
      aria-pressed={selected}
      aria-disabled={disabled}
      tabIndex={tabIndex ?? (disabled ? -1 : 0)}
      onPress={activate}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {leading}
      {isPrimitiveChild ? (
        <Text
          fontFamily="$body"
          fontSize={controlSize === "sm" ? "$2" : "$3"}
          lineHeight={controlSize === "sm" ? "$2" : "$3"}
          fontWeight="600"
          color={textColor}
          numberOfLines={1}
        >
          {children}
        </Text>
      ) : (
        children
      )}
      {trailing}
      {onRemove && (
        <View
          role="button"
          aria-label={removeLabel}
          tabIndex={disabled ? -1 : 0}
          paddingHorizontal={2}
          borderRadius="$full"
          $platform-web={{ cursor: disabled ? "not-allowed" : "pointer" }}
          onPress={(event: any) => {
            event?.stopPropagation?.();
            if (!disabled) onRemove();
          }}
          onKeyDown={(event: any) => {
            if (event?.key === " " || event?.key === "Enter") {
              event.preventDefault?.();
              event.stopPropagation?.();
              if (!disabled) onRemove();
            }
          }}
        >
          <Text
            fontFamily="$body"
            fontSize={controlSize === "sm" ? "$2" : "$3"}
            lineHeight={controlSize === "sm" ? "$2" : "$3"}
            fontWeight="700"
            color={textColor}
          >
            ×
          </Text>
        </View>
      )}
    </ChipFrame>
  );
}
