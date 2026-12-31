# Akara — Example Fixture

Minimal Expo (iOS, Android, and web) app showcasing all 21 components exported by `akara-tamagui` in light and dark themes.

- **Live web demo:** https://vivekfyi.github.io/akara-tamagui/demo/ *(deployed automatically from `main` via `.github/workflows/pages.yml`)*
- **Live Expo Go preview (SDK 54):** https://expo.dev/accounts/vivex/projects/akara-tamagui-example/branches/preview *(published automatically from `main` via `.github/workflows/eas-update.yml`)*

<a href="https://expo.dev/accounts/vivex/projects/akara-tamagui-example/branches/preview">
  <img src="https://qr.expo.dev/eas-update?projectId=0c256282-63c1-4d58-b853-897cfc3136ec&amp;runtimeVersion=0.1.0&amp;channel=preview" alt="Scan to open Akara demo in Expo Go" width="180" height="180" />
</a>

Direct Expo Go link (no account required):

```text
exp://u.expo.dev/0c256282-63c1-4d58-b853-897cfc3136ec?runtime-version=0.1.0&channel-name=preview
```

## Run locally

Build the library at the repo root first, then install and start the example app:

```sh
# From repository root
npm run build

# From example/
npm install
npm start
```

Target a specific platform with `npm run web`, `npm run ios`, `npm run android`, or `npm run export:web`.

## Share on real devices via Expo Go (EAS Update)

Because `akara-tamagui` has zero custom native modules, it runs directly in **Expo Go** (SDK 54). Anyone can scan the QR code above with **Expo Go** (Android) or the **Camera** app (iOS) with no sign-in required.

EAS Update is already configured (`expo.extra.eas.projectId` in `example/app.json` + `EXPO_TOKEN` repository secret), so [`.github/workflows/eas-update.yml`](../.github/workflows/eas-update.yml) publishes a fresh preview update on every push/auto-merge to `main`.

### Manual publish (optional, PowerShell inside `example/`)

```powershell
eas update --channel preview --message "Manual Akara preview"
```

### Optional: standalone Android APK

```powershell
eas build -p android --profile preview
```
