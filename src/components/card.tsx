import { View, type GetProps } from "@tamagui/core";

export type CardSurfaceProps = GetProps<typeof View>;

export function CardSurface(props: CardSurfaceProps) {
  return (
    <View
      backgroundColor="$surface"
      borderColor="$borderColor"
      borderRadius="$4"
      borderWidth={1}
      padding="$4"
      {...props}
    />
  );
}
