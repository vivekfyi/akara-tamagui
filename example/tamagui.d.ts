import type { StarterTamaguiConfig } from "akara-tamagui";

declare module "@tamagui/web" {
  interface TamaguiCustomConfig extends StarterTamaguiConfig {}
}
