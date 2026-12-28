# Tamagui Starter UI

An open-source, themeable UI foundation built with Tamagui for Expo apps targeting iOS, Android, and web. It is designed to work alongside a separate Next.js app; share design tokens and selected components where they fit, not app-specific screens.

## Status

This project is an early foundation, not a complete design system. The first release establishes light/dark tokens and a small set of styled components. APIs and supported versions may change before a stable release.

Explore the [project website](https://vivekfyi.github.io/tamagui-starter-ui/) and the
[interactive theme board](docs/theme-board.html).
GitHub Pages publishes the `docs/` directory from the `main` branch.

## Components

- `Button` — primary, secondary, outline, and ghost tones; small, medium, and large scales
- `CardSurface` — themed surface container
- `Input` — themed text input with a visible focus treatment
- `Text` — title, heading, body, and muted styles

## Install

```sh
npm install github:vivekfyi/tamagui-starter-ui
```

The package installs Tamagui 2.7.7 and expects the consuming app to provide React Native Web 0.21.x (included in Expo projects with web enabled). It currently targets React 19+ and Expo / React Native 0.81+. Check the peer dependencies before upgrading the platform stack.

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

## Development

Run `npm run typecheck` to check the library source. The starter app is the integration fixture for native and web platform validation.

## License

MIT
