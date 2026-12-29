# Akara — Example Fixture

Minimal Expo (iOS, Android, and web) app showcasing all 21 components exported by `akara-tamagui` in light and dark themes.

- **Live web demo:** https://vivekfyi.github.io/akara-tamagui/demo/ *(deployed automatically from `main` via `.github/workflows/pages.yml`)*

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

Because `akara-tamagui` has zero custom native modules, it runs directly in **Expo Go** (SDK 54).

One-time setup (PowerShell, inside `example/`):

```powershell
npm install -g eas-cli
eas login
eas init
eas update --channel preview --message "Initial Akara preview"
```

After running `eas init`, commit the generated `expo.extra.eas.projectId` in `example/app.json` and add your Expo access token as the **`EXPO_TOKEN`** GitHub repository secret. From then on, [`.github/workflows/eas-update.yml`](../.github/workflows/eas-update.yml) publishes a fresh Expo Go preview update automatically on every push to `main`.

Users can open the preview by installing **Expo Go** on iOS/Android and scanning the QR code from your Expo project dashboard (https://expo.dev).

### Optional: standalone Android APK

```powershell
eas build -p android --profile preview
```
