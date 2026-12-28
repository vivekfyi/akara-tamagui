# Tamagui Starter UI

An open-source, themeable UI foundation built with Tamagui for Expo apps targeting iOS, Android, and web. It is designed to work alongside a separate Next.js app; share design tokens and selected components where they fit, not app-specific screens.

## Status

This project is an early foundation, not a complete design system. It provides light/dark tokens, typography/media/shorthand config, and a small set of styled components. APIs and supported versions may change before a stable release.

Explore the [project website](https://vivekfyi.github.io/tamagui-starter-ui/) and the
[interactive theme board](docs/theme-board.html).
GitHub Pages publishes the `docs/` directory from the `main` branch.

## Components

- `Alert` — inline feedback banner (`info`, `success`, `warning`, `danger`, `neutral`) with accessible `status`/`alert` roles and optional `title`, `description`, `icon`, and `action` slots
- `Avatar` — circular initials/media container (`sm`, `md`, `lg`, `xl`; `accent`, `neutral`, `primary`) with an optional `media` slot for `expo-image`, `Image`, or `<img>`
- `Badge` — status pill (`neutral`, `accent`, `success`, `warning`, `danger`, `info`; `sm`, `md`) with automatic text wrapping for React Native
- `Button` — `primary`, `secondary`, `outline`, `ghost`, and `destructive` tones; `sm`, `md`, and `lg` scales; `fullWidth`; hover/press/focus-visible/disabled states (on native, add `hitSlop` on `sm` buttons to keep a 44pt+ touch target)
- `CardSurface` — styled `View` surface container with `default`, `muted`, and `elevated` variants, `inset` scales (`none`, `sm`, `md`, `lg`), and `interactive` states
- `Field` & `Label` — form field wrapper pairing labels, required indicators, hints, and error alerts with any control
- `Input` — themed text input with non-shifting focus ring, `placeholderTextColor`, `invalid` and `disabled` states, and `sm`, `md`, and `lg` scales
- `ListItem` — mobile row primitive with `leading`, `title`, `subtitle`, and `trailing` slots plus interactive/disabled states
- `Text` — `title`, `heading`, `body`, `label`, `caption`, `muted`, and `code` variants using `heading`, `body`, and `mono` font scales, plus semantic `tone` variants
- `TextArea` — multiline themed input built on `@tamagui/input` with `sm`, `md`, and `lg` scales and `invalid`/`disabled` states
- `XStack`, `YStack`, & `Separator` — row/column layout primitives and horizontal/vertical dividers

## Install

```sh
npm install github:vivekfyi/tamagui-starter-ui
```

Tamagui (`@tamagui/core`, `@tamagui/button`, `@tamagui/input` `>=2.7.7 <3`) is declared as a peer dependency so consuming apps share a single Tamagui runtime and context. It targets React 19+ and Expo / React Native 0.81+ (with `react-native`, `react-dom`, and `react-native-web` `0.21+` marked as optional peers).

## Configure

Wrap the Expo application in Tamagui's provider and use the shared config:

```tsx
import {
  TamaguiProvider,
  Theme,
  tamaguiConfig,
} from "@vivekfyi/tamagui-starter-ui";

export function AppProviders({
  children,
  colorScheme,
}: React.PropsWithChildren<{ colorScheme: "light" | "dark" }>) {
  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
      <Theme name={colorScheme}>{children}</Theme>
    </TamaguiProvider>
  );
}
```

Drive `colorScheme` from the app's theme preference so the Tamagui theme follows light/dark changes.

### TypeScript Token Augmentation

To enable autocomplete and strict typing for custom tokens (`$primary`, `$surface`, `$danger`, `$focusRing`, etc.) in your consuming app without restricting apps that extend `tamaguiConfig`, add a `tamagui.d.ts` file to your app:

```ts
import type { StarterTamaguiConfig } from "@vivekfyi/tamagui-starter-ui";

declare module "@tamagui/web" {
  interface TamaguiCustomConfig extends StarterTamaguiConfig {}
}
```

## Development

- `npm run typecheck` — check TypeScript types across `src/`
- `npm run build` — emit ESM JavaScript and `.d.ts` declarations to `dist/` (also runs on `prepare`)

The starter app is the integration fixture for native and web platform validation.

## License

MIT
