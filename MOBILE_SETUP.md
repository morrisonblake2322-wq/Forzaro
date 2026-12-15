# Forzaro V5.3 — local device beta
This is a Capacitor wrapper starter, not a signed APK or IPA. Existing web app and backend are preserved. Native builds intentionally use local accounts only; do not use real health data. No cloud, live AI, billing or cross-device sync in this native beta. Browser barcode support varies; use manual entry when unavailable. Native scanner, push notifications and recurring native reminders are not implemented.

## Windows / Android
1. Install Node.js 22+, Android Studio (Capacitor 8 compatible), Android SDK and JDK as described in https://capacitorjs.com/docs/v8/getting-started/environment-setup .
2. Extract ZIP, open terminal in project directory, run `npm install`.
3. Run `npm run mobile:android` once to generate Android project, then `npm run mobile:sync` and `npm run android:open`.
4. Connect a test phone with USB debugging enabled or create an emulator. Select device and press Run in Android Studio.

## macOS / iOS
Install compatible Xcode and follow Capacitor environment setup. Run `npm install`, `npm run mobile:ios` once, then `npm run mobile:sync` and `npm run ios:open`. Select a simulator or configure your own signing team for a real device. Use macOS or a suitable remote build environment; Windows alone cannot run Xcode.

## Test checklist
- Register with synthetic local credentials; complete a workout and log food; close and reopen.
- Open More > Reminders, schedule a test notification, grant permission, background the app and check delivery after about one minute. Cancel a pending test and confirm no delivery. Timing is inexact.
- Check safe areas, keyboard, back navigation, photo upload, manual barcode entry and account deletion. Do not rely on notification delivery for important events.
- Native app identifier com.forzaro.fitness is provisional; verify availability before publishing. Existing PNG assets are supplied but must be applied to native icon/splash resources. No native permissions for barcode camera configured yet.
- Dependencies, native compilation, physical-device tests and store review are outstanding. Production cloud, privacy review, and store-compliant subscription integration are release blockers.

Web testing: `npm start` (local server); see BETA_SETUP.md for configuration. Never put server keys into www or client code.
