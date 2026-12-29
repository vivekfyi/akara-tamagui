import type { StarterTamaguiConfig } from "tamagui-kit";

declare module "@tamagui/web" {
  interface TamaguiCustomConfig extends StarterTamaguiConfig {}
}
