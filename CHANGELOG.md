# Changelog

All notable changes to `akara-tamagui` are documented in this file.

## [0.7.1] - 2026-12-31

### Fixed
- **`Button`**: omit `aria-disabled` (and `aria-busy`) when `false` instead of emitting `aria-disabled="false"`. Tamagui compiles `disabledStyle` to an `[aria-disabled]` attribute-presence selector on web, which caused every enabled `Button` to render faded at `opacity: 0.5` with `pointer-events: none`.

## [0.7.0] - 2026-12-31

### Added
- **`Spinner`** (plus **`NativeSpinner`** in `akara-tamagui/native`): accessible loading indicator (`sm`, `md`, `lg`; `primary`, `muted`, `danger`, `success`, `foreground`, `primaryForeground`), using reduced-motion-aware CSS rotation on web and `ActivityIndicator` on native.
- **`RadioGroup` & `RadioItem`**: accessible single-choice control (`vertical`/`horizontal`, `sm`/`md`, declarative `options` or composable children, pure-`View` indicator dot, keyboard selection).
- **`SearchInput`**: search field built on `Input` with leading icon, clear button, `loading` spinner slot, and optional debounced `onSearchChange`.
- **`PasswordInput`**: password field built on `Input` with an accessible show/hide toggle.
- **`Accordion`** (`Accordion.Item`, `Accordion.Trigger`, `Accordion.Content`): compound disclosure component supporting `single`/`multiple` modes, `collapsible`, and keyboard toggling.
- **`ListSection`**: grouped `CardSurface` wrapper with optional `title`/`footer` and automatic `Separator` dividers between rows.
- **`AvatarGroup`**: overlapping `Avatar` stack with ring border and automatic `+N` overflow badge.
- **`StatCard`**: KPI summary card built on `CardSurface` and `Badge` with optional delta pill, icon, and hint.

### Improved
- **`Button`**: replaced the fallback `"⋯"` busy text with `Spinner` matching the button tone.

## [0.6.0] - 2026-12-31

### Added
- **`createAkaraConfig` & `createAkaraThemes`** (exported from both `akara-tamagui` and `akara-tamagui/config`): customize the default brand preset (`indigo`, `emerald`, `amber`, `rose`), override `light`/`dark` semantic colors, swap `fontFamilies` (`heading`, `body`, `mono`), adjust `radius` tokens, or set `defaultFont` while preserving concrete native-safe theme values (no `$token` indirection).
- **Built-in brand presets & sub-themes (`brandPresets`)**: `indigo` (default), `emerald`, `amber`, and `rose` — available both via `createAkaraConfig({ brand })` and dynamically at runtime via `<Theme name="emerald">` inside `light` or `dark` mode (`light_emerald` / `dark_emerald`, etc.).
- **`scripts/check-themes.mjs`** (`npm run check:themes`, wired into `prepublishOnly` and CI): validates every theme entry in `tamaguiConfig` and all `createAkaraConfig({ brand })` presets resolves to a concrete hex/rgba color string with zero `$token` references.
- Live brand preset switcher (`Indigo`, `Emerald`, `Amber`, `Rose`) in `example/App.tsx`.

### Improved
- Expanded `scripts/check-contrast.mjs` to enforce WCAG AA (`>= 4.5:1`) for all built-in brand presets in both light and dark modes (56 pairs total).

## [0.5.1] - 2026-12-30

Fixes [#22](https://github.com/vivekfyi/akara-tamagui/issues/22) and [#21](https://github.com/vivekfyi/akara-tamagui/issues/21) (theme colors falling back to transparent / `#000000` on Android Fabric).

### Fixed
- **`src/config.ts`**: Populated `themes.light` and `themes.dark` with concrete color strings (`#...` / `rgba(...)`) shared from a `colorValues` palette instead of `"$...Light"` / `"$...Dark"` string references. Tamagui's native `getTokenForKey` only resolves theme entries one level deep, so indirect `$token` strings failed on Android Fabric across `Sheet`, `SheetBackdrop`, `Alert`, `Avatar`, `Text`, `Toast`, and `Button` label text.

### Tests
- Added a regression test in `tests/components.test.tsx` asserting every entry in `tamaguiConfig.themes.light` and `tamaguiConfig.themes.dark` is a concrete color string (no `"$"` references) and resolves in one pass via `getTokenForKey`.

## [0.5.0] - 2026-12-30

Fixes [#19](https://github.com/vivekfyi/akara-tamagui/issues/19) (Android Fabric blank-screen crash) and [#18](https://github.com/vivekfyi/akara-tamagui/issues/18) (`Button` collapsing to `16px` height).

### Breaking Changes
- Renamed `scale` variant/prop to **`controlSize`** across `Avatar`, `Badge`, `Button`, `Checkbox`, `Chip`, `Input`, `OTPInput`, `Progress`, `Select`, `Switch`, and `TextArea`. `scale` collides with Tamagui's `stylePropsTransform.scale`, causing Tamagui to ignore the variant on web and emit `transform: [{ scale: "md" }]`, which crashes Android Fabric (`UnexpectedNativeTypeException`).
- Renamed `inset` variant/prop to **`paddingPreset`** on `CardSurface` and `ListItem` (`inset` collides with Tamagui's `validStyles.inset`).
- Existing TypeScript union aliases (`AvatarScale`, `BadgeScale`, `CheckboxScale`, `ChipScale`, `OTPInputScale`, `ProgressScale`, `SelectScale`, `SwitchScale`) are retained for type-import compatibility.

### Fixed
- **`Button`**, **`Input`**, and **`TextArea`**: Enabled `unstyled: true` in `defaultVariants` with explicit layout/focus base styles so `@tamagui/button` and `@tamagui/input` no longer apply `size: "$true"` (which resolved height/padding to `tokens.size.true = 16`).
- **`Button`**: Replaced explicit `undefined` overrides for `height`, `paddingHorizontal`, and `paddingVertical` with conditional spreads so `controlSize` and `tone="link"` variants apply cleanly.

### Added
- **`scripts/check-variants.mjs`** (`npm run check:variants`, wired into `prepublishOnly` and CI): AST-based check asserting no `styled()` variant key in `src/` collides with `@tamagui/helpers` style props or `src/config.ts` shorthands.

## [0.4.1] - 2026-12-29

### Fixed
- **`Button`**: replaced invalid React Native `color="inherit"` on label text and busy fallback spinner with explicit tone-mapped theme tokens (`$primaryForeground`, `$accentInk`, `$dangerForeground`, `$color`), honoring caller `color` overrides.

### Improved
- Added all `akara-tamagui/native` adapter exports to `tests/types/augmentation.test-d.ts` so CI verifies them under strict `TamaguiCustomConfig` augmentation.
- Updated `example/App.tsx` to showcase `Button` `primary-bordered` / `link` / `busy` / `scale="icon"`, `Input` `leftIcon`, `Progress` `showLabel`, `Skeleton` `animated`, and `Sheet` `scrollable` + `snapPoints`.
- Documented the `/native` subpath in `docs/index.html`.

## [0.4.0] - 2026-12-29

Addresses migration gaps reported in [#15](https://github.com/vivekfyi/akara-tamagui/issues/15) while keeping `react-native` optional for pure web / Next.js builds.

### Added
- **`akara-tamagui/native` subpath (`src/native.tsx`)**: opt-in React Native adapters (`NativeDialog`, `NativeAlertDialog`, `NativeSheet`, `NativeSelect`, `NativeContextMenu`, `NativeSkeleton`) backed by native `<Modal onRequestClose={...}>`, `<ScrollView>`, and reduced-motion-aware `Animated.loop`.
- **`Button`**: `loading` / `busy`, `loadingText` / `busyText`, `spinner`, `leftIcon`, `rightIcon`, `scale="icon"`, `tone="link"`, `tone="primary-bordered"`, and exported `ButtonFrame`.
- **`Input`**: optional `leftIcon` / `rightIcon` slots (zero wrapper overhead when omitted).
- **`OTPInput`**: Android-aware `autoComplete` (`isAndroid ? "sms-otp" : "one-time-code"`), `importantForAutofill="yes"`, and `inputMode="numeric"` when `numericOnly` is true.
- **`Dialog` / `AlertDialog` / `Sheet`**: `safeAreaInsets` and `renderModal` portal hook. `Sheet` adds `scrollable`, `renderScrollView`, sticky footer outside scroll body, `minHeightFraction`, `maxHeightFraction`, and handle-cycling `snapPoints`.
- **`Select` & `ContextMenu`**: `presentation="inline" | "sheet"` (plus `sheetProps`), optional `label` on `Select`, and optional `title` / `cancelLabel` on `ContextMenu`.
- **`Skeleton`**: optional reduced-motion-aware `animated` pulse (CSS `@keyframes` on web, `Animated.loop` via `NativeSkeleton` on native).
- **`ToastProvider`**: `topOffset`, `bottomOffset`, and `renderPortal` props for tab-bar / safe-area clearance and overlay layering.
- **`Progress`**: optional `showLabel`, `labelPosition` (`"inline" | "top"`), and `formatLabel` props.

## [0.3.0] - 2026-12-29

### Added
- **`Progress`** — accessible linear progress bar (`primary`, `success`, `warning`, `danger`, `info`; `sm`, `md`, `lg`) with clamped `progressbar` ARIA attributes.
- **`Select`** — accessible dropdown select (`sm`, `md`, `lg`) with option descriptions, keyboard navigation (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`), controlled/uncontrolled state, `invalid`, and `disabled`.
- **`OTPInput`** — multi-digit verification code input (`sm`, `md`, `lg`) backed by a single overlaid `Input` for reliable native SMS autofill, paste, and backspace.
- **`AlertDialog`** — confirmation dialog built on `Dialog` with `role="alertdialog"`, explicit confirm/cancel actions (`default` / `destructive`), and `dismissOnBackdrop: false` default.
- **`Chip`** — interactive filter/selection pill (`default`, `accent`; `sm`, `md`) with `selected`, keyboard toggling, and optional removable button.
- **`ContextMenu`** — trigger + floating menu (`role="menu"` / `menuitem`) with `start`/`end` alignment, icons, separators, destructive/disabled items, and Escape close.
- **`Toast`, `ToastProvider`, & `useToast`** — snackbar/toast system (`neutral`, `info`, `success`, `warning`, `danger`) with `top`/`bottom` placement, auto-dismiss timers, and manual dismiss.
- Updated `tests/components.test.tsx`, `tests/types/augmentation.test-d.ts`, `example/App.tsx`, `README.md`, and `docs/index.html`.

## [0.2.0] - 2026-12-28

### Added
- **Core primitives:** `XStack`, `YStack`, `Separator`, `TextArea`, `Label` (`render: "label"` on web), `Field`, `Badge`, `Alert`, `Avatar` (derived initials + custom `media` slot), and `ListItem`.
- **Interactive & overlay primitives:** `Switch`, `Checkbox` (with pure-`View` checkmark and `indeterminate` state), compound `Tabs` (`underline` / `segmented`), `Dialog`, `Sheet`, `Skeleton`, and `EmptyState`.
- **Tamagui config:** `heading`, `body`, and `mono` fonts via `createFont`, `shorthands`, `media` breakpoints, `settings: { defaultFont: "body" }`, semantic `danger`/`info`/hover/press/focus/overlay/shadow tokens, and standard Tamagui theme keys (`backgroundHover`/`Press`/`Focus`, `borderColorHover`/`Press`/`Focus`, `outlineColor`, `placeholderColor`).
- **Package exports & build:** `./config` subpath export for token-only sharing, ESM build via `tsconfig.build.json` + `scripts/build.mjs` (`dist/` + `.d.ts` with `.js` relative specifiers), and re-exported core helpers/prop types from `src/index.tsx`.
- **Testing & CI:**
  - Automated WCAG AA contrast check (`scripts/check-contrast.mjs`, `npm run check:contrast`) covering 32 light/dark token pairs.
  - Vitest + React Testing Library smoke and behavior tests (`tests/components.test.tsx`, `npm test`) covering all 21 components in light and dark themes.
  - Strict `TamaguiCustomConfig` module augmentation type check (`tsconfig.augmentation-test.json`, `npm run check:types-aug`).
  - Self-contained Expo 54 + web fixture app in `example/`.

### Changed
- Moved `@tamagui/core`, `@tamagui/button`, and `@tamagui/input` to `peerDependencies` (`>=2.7.7 <3`) to prevent duplicate Tamagui runtime/context copies in consuming apps.
- Marked `react-native-web` as an optional peer dependency and removed upper bounds `<0.82` / `<0.22` on `react-native` and `react-native-web`.
- Darkened `mutedForegroundLight` from `#667085` to `#5d667a` so light muted text on `mutedLight` clears WCAG AA (`5.11:1`, up from `4.42:1`).
- Converted `CardSurface` to `styled(View, ...)` with `default`, `muted`, and `elevated` variants, `inset` scales, and `interactive` states.
- Hardened `Button` (`hoverStyle`, `pressStyle`, `focusVisibleStyle`, `disabledStyle`, `destructive` tone, `fullWidth`), `Input` (non-shifting focus ring, `placeholderTextColor`, `scale`, `invalid`, `disabled`), and `Text` (`label`, `caption`, `code` variants and semantic `tone` variants).
- Synced `README.md`, `docs/index.html`, and `docs/theme-board.html` (including `--danger-ink` for dark mode contrast).

## [0.1.0] - Initial foundation
- Initial indigo light/dark tokens, `tamaguiConfig`, `Button`, `CardSurface`, `Input`, `Text`, GitHub Pages docs site, and theme board.
