# Forzaro 5.5 Android beta
This package contains source and a build helper, not a compiled APK. Android SDK/Gradle are unavailable in the authoring environment. No native build or phone test has been performed.

## Windows setup
1. Install Node.js 22+ from https://nodejs.org/ and Android Studio 2025.2.1 or newer from https://developer.android.com/studio . Follow https://capacitorjs.com/docs/v8/getting-started/environment-setup to install the compatible Android SDK and JDK (21). Accept SDK licenses. Set ANDROID_HOME if using a nonstandard SDK location.
2. Extract the entire ZIP. Double-click BUILD_ANDROID.bat. Internet access is needed for npm and Gradle downloads. Alternatively run `npm install` then `npm run android:debug` in the extracted folder.
3. On success, the APK is copied to builds/Forzaro-5.5-debug.apk. It is debug-signed and intended for private testing only.
4. Connect an Android phone with USB debugging enabled, authorize your own computer, and run `adb install -r builds/Forzaro-5.5-debug.apk` from the project directory (adb must be on PATH). Alternatively open Android Studio using `npm run android:open`, select the phone, then press Run. Disable USB debugging when finished.

## Acceptance tests (all pending device execution)
- Register using synthetic credentials; sign out and sign back in. Verify data survives restart and no cross-account data leakage.
- Select a program, start a workout, log sets, verify timer/rest and finish. Check history and records.
- Log food, search recipes, generate meal plan, verify totals and grocery list.
- Record body measurements and delete a synthetic photo. Export data and delete test account.
- Test portrait and landscape, Android back button, keyboard, small screens and offline operation.
- Verify manual barcode entry failure handling offline; native camera scanning is not implemented.
- Verify native notification test with permission granted and denied; scheduled delivery is not guaranteed.
- Verify cloud, payment and live AI controls cannot operate in the native local-only beta.
- Capture device model, Android version, reproduction steps and error logs for each failure; do not include passwords or real health data.

Do not distribute a debug APK publicly. Production cloud, billing compliance, privacy/legal review, security testing and release signing remain blockers. Native splash and icon configuration remain pending. Existing web backend and source are retained; they are not copied into native www assets.
