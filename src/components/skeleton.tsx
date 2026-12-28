import { View, styled, type GetProps } from "@tamagui/core";

export const Skeleton = styled(View, {
  name: "StarterSkeleton",
  backgroundColor: "$muted",
  borderRadius: "$2",
  overflow: "hidden",
  "aria-hidden": true,
  variants: {
    variant: {
      rect: {
        borderRadius: "$3",
        height: 48,
        width: "100%",
      },
      text: {
        borderRadius: "$1",
        height: 16,
        width: "100%",
      },
      circle: {
        borderRadius: "$full",
        width: 40,
        height: 40,
      },
    },
  } as const,
  defaultVariants: {
    variant: "rect",
  },
});

export type SkeletonProps = GetProps<typeof Skeleton>;
