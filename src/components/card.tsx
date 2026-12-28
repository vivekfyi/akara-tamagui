import { View, type GetProps } from "tamagui";

export type CardSurfaceProps = GetProps<typeof View>;

export function CardSurface(props: CardSurfaceProps) {
  return (
    <View
      backgroundColor="$surface"
      borderColor="$borderColor"
      borderRadius="$5"
      borderWidth={1}
      padding="$4"
      {...props}
    />
  );
}
