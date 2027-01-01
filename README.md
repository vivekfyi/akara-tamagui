# Akara

Akara is an open-source, themeable design system for Expo apps targeting iOS, Android, and web — implemented with Tamagui (`akara-tamagui`). It is designed to work alongside a separate Next.js app; share design tokens and selected components where they fit, not app-specific screens.

## [Try the preset playground](https://vivekfyi.github.io/akara-tamagui/demo/)

Edit the project name, switch styles and select **Compare Material & Cupertino**. Both previews share one draft. Open **Customize preview** to try a hex color, font, spacing and corner radius. The existing gallery below uses the global brand and light or dark theme.

The playground runs the source build on `main`. The published 0.7.1 package predates the `akara-tamagui/design` entry point. See the [setup guide and React example](docs/preset-example.md) or [inspect the playground](example/PresetPlayground.tsx).

## Engineering references

- [v0.7.1 compatibility and test coverage](docs/compatibility-baseline.md)
- [Semantic tokens and precedence](docs/semantic-tokens.md)
- [Current and proposed component APIs](docs/component-contract.md)
- [Performance and compatibility budgets](docs/budgets.md)

## Status

This project is an early foundation, not a complete design system. It provides light/dark tokens, typography/media/shorthand config, and a small set of zero-extra-dependency Tamagui components. APIs and supported versions may change before a stable release.

Explore the [project website](https://vivekfyi.github.io/akara-tamagui/), the
[live Expo Web demo](https://vivekfyi.github.io/akara-tamagui/demo/), and the
[interactive theme board](docs/theme-board.html).
GitHub Pages deploys `docs/` and the exported `example/` web demo via [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

### Try on a phone with Expo Go (SDK 54)

No Expo account required — scan this QR code with **Expo Go** (Android) or the **Camera** app (iOS), or open the direct link:

<a href="https://expo.dev/accounts/vivex/projects/akara-tamagui-example/branches/preview">
  <img src="https://qr.expo.dev/eas-update?projectId=0c256282-63c1-4d58-b853-897cfc3136ec&amp;runtimeVersion=0.1.0&amp;channel=preview" alt="Scan to open Akara demo in Expo Go" width="160" height="160" />
</a>

```text
exp://u.expo.dev/0c256282-63c1-4d58-b853-897cfc3136ec?runtime-version=0.1.0&channel-name=preview
```

Preview updates publish automatically to branch `preview` via [`.github/workflows/eas-update.yml`](.github/workflows/eas-update.yml).

## Components

- `Accordion` — compound disclosure (`Accordion`, `Accordion.Item`, `Accordion.Trigger`, `Accordion.Content`) with `single`/`multiple` modes and keyboard toggling
- `Alert` — inline feedback banner (`info`, `success`, `warning`, `danger`, `neutral`) with accessible `status`/`alert` roles and optional `title`, `description`, `icon`, and `action` slots
- `AlertDialog` — confirmation modal built on `Dialog` with `role="alertdialog"`, explicit confirm/cancel buttons (`default` / `destructive`), and `dismissOnBackdrop: false` by default
- `Avatar` — circular initials/media container (`sm`, `md`, `lg`, `xl`; `accent`, `neutral`, `primary`) with an optional `media` slot for `expo-image`, `Image`, or `<img>`
- `AvatarGroup` — overlapping `Avatar` stack with ring border and automatic `+N` overflow counter
- `Badge` — status pill (`neutral`, `accent`, `success`, `warning`, `danger`, `info`; `sm`, `md`) with automatic text wrapping for React Native
- `Button` — `primary`, `primary-bordered`, `secondary`, `outline`, `ghost`, `link`, and `destructive` tones; `sm`, `md`, `lg`, and `icon` `controlSize` presets; `fullWidth`; `busy` spinner; hover/press/focus-visible/disabled states (on native, add `hitSlop` on `sm` buttons to keep a 44pt+ touch target)
- `CardSurface` — styled `View` surface container with `default`, `muted`, and `elevated` variants, `paddingPreset` options (`none`, `sm`, `md`, `lg`), and `interactive` states
- `Checkbox` — accessible checkbox (`sm`, `md`) with pure-`View` checkmark, `indeterminate`, `invalid`, `disabled`, keyboard toggling on web, and optional inline `label`
- `Chip` — interactive filter/selection pill (`default`, `accent`; `sm`, `md`) with `selected`, `onSelectedChange`, keyboard toggling, and optional `onRemove` button
- `ContextMenu` — trigger + floating menu (`role="menu"` / `menuitem`) with `start`/`end` alignment, icons, separators, destructive items, disabled items, and Escape close
- `Dialog` — lightweight modal overlay with backdrop dismiss and web `Escape` handling (wrap in React Native `<Modal>` or use `NativeDialog` from `akara-tamagui/native`)
- `EmptyState` — centered icon, title, description, and action layout
- `Field` & `Label` — form field wrapper pairing labels (`render: "label"` on web), required indicators, hints, and error alerts with any control
- `Input` — themed text input with non-shifting focus ring, `placeholderTextColor`, `invalid` and `disabled` states, and `sm`, `md`, and `lg` `controlSize` presets
- `ListItem` — mobile row primitive with `leading`, `title`, `subtitle`, and `trailing` slots plus `paddingPreset` (`sm`, `md`, `lg`) and interactive/disabled states
- `ListSection` — grouped `CardSurface` container with optional `title`/`footer` and automatic `Separator` dividers between rows
- `OTPInput` — multi-digit verification code input (`sm`, `md`, `lg`) backed by a single overlaid `Input` for native SMS autofill, paste, and backspace handling
- `PasswordInput` — password field built on `Input` with an accessible show/hide toggle
- `Progress` — accessible linear progress bar (`primary`, `success`, `warning`, `danger`, `info`; `sm`, `md`, `lg`) with clamped ARIA progress values
- `RadioGroup` & `RadioItem` — accessible single-choice radio control (`vertical`/`horizontal`, `sm`/`md`) with pure-`View` indicator dot and declarative `options` or composable children
- `SearchInput` — search field built on `Input` with leading icon, clear button, `loading` spinner slot, and optional debounced `onSearchChange`
- `Select` — accessible dropdown select (`sm`, `md`, `lg`) with option descriptions, keyboard navigation (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`), `invalid`, and `disabled` states
- `Sheet` — lightweight bottom-sheet overlay with drag handle, backdrop dismiss, and web `Escape` handling (or use `NativeSheet` from `akara-tamagui/native`)
- `Skeleton` — loading placeholder block (`rect`, `text`, `circle`) hidden from screen readers
- `Spinner` — accessible loading indicator (`sm`, `md`, `lg`; semantic tones) using CSS rotation on web (or `NativeSpinner` wrapping `ActivityIndicator` in `akara-tamagui/native`)
- `StatCard` — KPI summary card built on `CardSurface` and `Badge` with optional delta pill, icon, and hint
- `Switch` — accessible toggle (`sm`, `md`) supporting controlled/uncontrolled state, keyboard toggling on web, and optional inline `label`
- `Tabs` — compound tabs (`Tabs`, `Tabs.List`, `Tabs.Tab`, `Tabs.Content`) with `underline` and `segmented` variants
- `Text` — `title`, `heading`, `body`, `label`, `caption`, `muted`, and `code` variants using `heading`, `body`, and `mono` font scales, plus semantic `tone` variants
- `TextArea` — multiline themed input built on `@tamagui/input` with `sm`, `md`, and `lg` `controlSize` presets and `invalid`/`disabled` states
- `Toast`, `ToastProvider`, & `useToast` — snackbar/toast feedback system (`neutral`, `info`, `success`, `warning`, `danger`) with `top`/`bottom` placement, auto-dismiss timers, and manual dismiss
- `XStack`, `YStack`, & `Separator` — row/column layout primitives and horizontal/vertical dividers

## Install

```sh
npm install akara-tamagui
```

Published on [npm](https://www.npmjs.com/package/akara-tamagui). Tamagui (`@tamagui/core`, `@tamagui/button`, `@tamagui/input` `>=2.7.7 <3`) is declared as a peer dependency so consuming apps share a single Tamagui runtime and context. It targets React 19+ and Expo / React Native 0.81+ (with `react-native`, `react-dom`, and `react-native-web` `0.21+` marked as optional peers).

### Theme presets in the source build

For opt-in component styling, see [one form across six presets](docs/preset-example.md). Import the provider and controls from `akara-tamagui/design` to select a preset, palette and mode independently.

### Share tokens & config only

To import only tokens, themes, fonts, media breakpoints, shorthands, and `tamaguiConfig` (for example in a separate Next.js app) without pulling component packages:

```ts
import {
  tamaguiConfig,
  tokens,
  themes,
  fonts,
} from "akara-tamagui/config";
```

### Native adapters (Expo / React Native)

To keep pure web and Next.js bundles free of `react-native`, native `<Modal>`, `<ScrollView>`, and `Animated` adapters live under the opt-in `akara-tamagui/native` subpath:

```tsx
import {
  NativeAlertDialog,
  NativeContextMenu,
  NativeDialog,
  NativeSelect,
  NativeSheet,
  NativeSkeleton,
} from "akara-tamagui/native";
```

- `NativeDialog`, `NativeAlertDialog`, and `NativeSheet` wrap overlays in React Native `<Modal>` with Android hardware-back dismissal via `onRequestClose`.
- `NativeSheet` adds a native `<ScrollView>` body, sticky footer, and optional `snapPoints` / `minHeightFraction` / `maxHeightFraction` / `safeAreaInsets`.
- `NativeSelect` and `NativeContextMenu` default to `presentation="sheet"` to prevent clipping inside scroll containers.
- `NativeSkeleton` pulses with `Animated.loop` and respects `AccessibilityInfo.isReduceMotionEnabled()`.

## Configure

Wrap the Expo application in Tamagui's provider and use the shared config:

```tsx
import {
  TamaguiProvider,
  Theme,
  tamaguiConfig,
} from "akara-tamagui";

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

### Theming & Brand Presets

Built-in WCAG AA brand presets (`indigo`, `emerald`, `amber`, `rose`) are available both at config creation time and dynamically via sub-themes (`light_<preset>` / `dark_<preset>`):

```tsx
import { createAkaraConfig, TamaguiProvider, Theme } from "akara-tamagui";

export const config = createAkaraConfig({
  brand: "emerald",
  radius: { 3: 8, 4: 12 },
  fontFamilies: { heading: "PlusJakartaSans", body: "Inter" },
  colors: {
    light: { background: "#f8fafc" },
    dark: { background: "#0b1120" },
  },
});

// Switch accent dynamically inside light/dark mode:
<TamaguiProvider config={config} defaultTheme="light">
  <Theme name="dark">
    <Theme name="rose">{children}</Theme>
  </Theme>
</TamaguiProvider>;
```

All themes generated by `createAkaraConfig` and `createAkaraThemes` keep concrete hex/rgba color strings so Tamagui native resolves every color in a single pass.

### Expo mobile chrome tips

This library intentionally avoids importing native-only Expo packages so web and Next.js consumers stay clean. In your Expo app:

- Wrap screens with `SafeAreaView` from `react-native-safe-area-context` using `backgroundColor={theme.background.val}`.
- Pair forms with `KeyboardAvoidingView` (`behavior="padding"` on iOS).
- Keep the native `StatusBar` (`expo-status-bar`) and root window background (`expo-system-ui` `setBackgroundColorAsync(theme.background.val)`) aligned when switching themes.

### TypeScript Token Augmentation

To enable autocomplete and strict typing for custom tokens (`$primary`, `$surface`, `$danger`, `$focusRing`, etc.) in your consuming app without restricting apps that extend `tamaguiConfig`, add a `tamagui.d.ts` file to your app:

```ts
import type { StarterTamaguiConfig } from "akara-tamagui";

declare module "@tamagui/web" {
  interface TamaguiCustomConfig extends StarterTamaguiConfig {}
}
```

## AI-Native Contributing

This repository is maintained exclusively by AI agents. See [`AGENTS.md`](AGENTS.md) for the canonical operating contract, [`.agents/playbooks/`](.agents/playbooks/) for task recipes, [`akara.manifest.json`](akara.manifest.json) for the machine-readable catalog, and [`llms.txt`](llms.txt) for the compact LLM summary.

## Development

- `npm run verify` — run the full deterministic gate (`typecheck`, `check:types-aug`, `build`, `test`, `check:contrast`, `check:themes`, `check:variants`, `check:invariants`, `check:catalog`, `check:release`). Supports `--json`, `--fast`, and `--base <ref>`.
- `npm run generate:catalog` — regenerate `akara.manifest.json` and `llms.txt` from `src/` AST and `dist/config.js`
- `npm run check:invariants` — enforce bundle purity, no `color="inherit"`, strict typing, `unstyled: true` on Tamagui inputs, export parity, type augmentation coverage, and package export integrity
- `npm run check:contrast` — verify all 56 light/dark and brand-preset token pairs meet WCAG AA (`>= 4.5:1`) against `dist/config.js`
- `npm run check:themes` — verify every theme entry across default and preset configs is a concrete native-safe color string (no `$token` references)
- `npm run check:variants` — verify no `styled()` variant key collides with Tamagui style props or config shorthands
- `npm run check:release` — verify `package.json`, `package-lock.json`, and `CHANGELOG.md` stay synchronized
- `npm run check:pr` — validate Conventional Commit PR title and `.github/PULL_REQUEST_TEMPLATE.md` sections

See [`example/`](example/README.md) for a minimal Expo (iOS, Android, and web) fixture showcasing all components in light and dark themes, and [`CHANGELOG.md`](CHANGELOG.md) for release notes.

## Publishing

Pushes to `main` run [`.github/workflows/publish.yml`](.github/workflows/publish.yml) using npm Trusted Publishing (OIDC) with provenance. Whenever `package.json`'s `version` is not yet published on npm, the workflow runs `prepublishOnly` checks (`typecheck`, `check:types-aug`, `build`, `test`, `check:contrast`, `check:themes`, `check:variants`) and publishes `akara-tamagui` publicly. When the version is already published, the workflow skips cleanly.

To release a new version:

1. Bump `"version"` in `package.json` (and sync `package-lock.json` via `npm install --package-lock-only`).
2. Update `CHANGELOG.md`.
3. Merge or push to `main` — GitHub Actions publishes automatically.

## License

MIT
