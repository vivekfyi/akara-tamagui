import { View, type GetProps } from "@tamagui/core";
import { Avatar, type AvatarProps, type AvatarScale } from "./avatar";
import { XStack } from "./layout";

const overlapMap: Record<AvatarScale, number> = {
  sm: -8,
  md: -10,
  lg: -12,
  xl: -16,
};

export interface AvatarGroupItem extends Omit<AvatarProps, "controlSize"> {
  key?: string | number;
}

export interface AvatarGroupProps extends Omit<GetProps<typeof XStack>, "children"> {
  items: AvatarGroupItem[];
  /** Maximum number of visible avatars before showing a `+N` overflow badge. */
  max?: number;
  controlSize?: AvatarScale;
  /** Ring color separating overlapping avatars. Defaults to `$surface`. */
  ringColor?: string;
}

/**
 * Displays a row of overlapping `Avatar` items with an automatic `+N` overflow
 * indicator when `items.length > max`.
 */
export function AvatarGroup({
  items,
  max = 4,
  controlSize = "md",
  ringColor = "$surface",
  ...rest
}: AvatarGroupProps) {
  const safeMax = Math.max(1, Math.floor(max));
  const visible = items.slice(0, safeMax);
  const overflow = Math.max(0, items.length - visible.length);
  const overlap = overlapMap[controlSize];

  return (
    <XStack alignItems="center" {...rest}>
      {visible.map((item, index) => {
        const { key, ...avatarProps } = item;
        return (
          <View
            key={key ?? avatarProps.name ?? avatarProps.initials ?? index}
            marginLeft={index === 0 ? 0 : overlap}
            borderRadius="$full"
            borderWidth={2}
            borderColor={ringColor}
          >
            <Avatar controlSize={controlSize} {...avatarProps} />
          </View>
        );
      })}
      {overflow > 0 && (
        <View
          marginLeft={overlap}
          borderRadius="$full"
          borderWidth={2}
          borderColor={ringColor}
        >
          <Avatar
            controlSize={controlSize}
            tone="neutral"
            initials={`+${overflow}`}
            aria-label={`${overflow} more`}
          />
        </View>
      )}
    </XStack>
  );
}
