# Forzaro 5.6 — performance and interface update

Based on the Windows-compatible 5.5 Android fix package. The app ID and storage keys are unchanged. No cloud or payment configuration changes.

## Update your already-working Android project (recommended)
1. Back up the existing project and use test data only. Close the app on the emulator, but keep the emulator and Android Studio available.
2. Extract the small update ZIP. Copy index.html and UPDATE_ANDROID_WEB.bat into your existing Forzaro project ROOT (the folder containing android, node_modules, scripts and package.json). Replace index.html when prompted. Do not delete or replace the existing android folder.
3. Double-click UPDATE_ANDROID_WEB.bat. This prepares and copies web assets using your existing Capacitor dependencies; it does not invoke Gradle.
4. In Android Studio, open the same Android project and click Run. Keep the Gradle JDK set to Java 21. No dependency reinstall or new Android project is required.
5. Sign in with the existing local test account, if needed. Check navigation, logging, and workout timers. Existing app data should remain if the same app ID/signing key is used and the app is not uninstalled or cleared; back up data before updating.

## Changes
- Recipe search/filter work runs only in the Recipes tab, cached search text, initial 12 matching cards, Show more reveals 12 more. All recipes remain available.
- Skip rebuilding unchanged bottom navigation; timer DOM updates only on changed text, one-second visible-session checks, pause reminder polling while hidden.
- Simplified backgrounds and shadows, touch feedback, typography, navigation active states, card styling and mobile spacing.
- Profile > Performance diagnostics > View render timings: last 20 synchronous render measurements in milliseconds. These are not end-to-end latency or device benchmarks.

## Verification
JavaScript syntax and 15 HTTP smoke checks passed in development. Interactive Chromium verification was blocked by environment browser policy. Windows update script, emulator behavior and performance improvements have not been verified on a device. Compare with 5.5 before claiming speed gains. Cloud and subscription limitations are unchanged.
