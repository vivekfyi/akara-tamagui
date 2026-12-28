import type { StarterTamaguiConfig } from "@vivekfyi/tamagui-starter-ui";

declare module "@tamagui/web" {
  interface TamaguiCustomConfig extends StarterTamaguiConfig {}
}
