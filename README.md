# Medsense React Native app

## Environemnt Setup
Follow [React Native's official docs](https://reactnative.dev/docs/environment-setup) to make sure you have everything for your environment.

The basic requirements are:
* Node v16
* Android Studio / Android development env
* XCode
* Cocoapods

### iOS Environment Setup
0. Look over [Fastlane's docs](https://docs.fastlane.tools/getting-started/ios/setup/) for notes on setting up Fastlane

1. Install Fastlane dependencies (this can be skipped if you do not need to send a release):
```
cd ios;
bundle update
```

## Project Setup

1. Install JS dependencies:
```
npm i
```

2. Install iOS dependencies:
```
cd ios
pod install
```

That's it!

## Running iOS
```
npx react-native run-ios
```

## Running Android (Development)
Use these steps for development builds with a debug keystore, suitable for testing on emulators or devices:

1. Ensure you have a debug keystore (run this only once if `android/app/debug.keystore` does not exist):
```
npm run generate-keystore
```

2. Clean the project to remove any generated files:
```
npm run clean
```

3. Clear Watchman to avoid caching issues:
```
npm run clear-watchman
```

4. Build and install the development Android APK:
```
npm run build-android-apk
```

5. Launch the app on a connected emulator or device:
```
adb shell am start -n com.medsense.health.app/.MainActivity
```

Alternatively, for development with hot reloading:
```
npx react-native run-android
```

## Production Android Build
For Google Play Store submission, build an Android App Bundle (AAB, preferred for dynamic delivery) or APK with a secure release keystore:

1. Generate a release keystore (run once, store securely outside the repo):
```
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

2. Update `android/app/build.gradle` `signingConfigs.release` with your keystore details:
```gradle
signingConfigs {
    release {
        storeFile file('path/to/my-release-key.keystore')
        storePassword 'your-store-password'
        keyAlias 'my-key-alias'
        keyPassword 'your-key-password'
    }
}
```

3. Build the AAB (recommended for Google Play):
```
npm run build-android-aab
```
Output: `android/app/build/outputs/bundle/medsenseProductionRelease/app-medsenseProduction-release.aab`

Or build an APK (if AAB is not needed):
```
cd android
./gradlew assembleMedsenseProductionRelease
```
Output: `android/app/build/outputs/apk/medsenseProduction/release/app-medsense-production-release.apk`

4. Upload the AAB or APK to the Google Play Console. Use Google Play App Signing for managed keys.

## Deploy Securely to Google Play Store
- **Google Play App Signing**: Upload your release keystore to the Play Console for Google to manage signing keys securely, protecting your app if the keystore is compromised.
- **Play Protect Certification**: Ensure your app passes Google's security checks.
- **Release Management**: Use internal, closed, and open testing tracks in the Play Console before production release.
- **Code Obfuscation**: Enable ProGuard or R8 in `android/app/build.gradle` (`minifyEnabled true`) for release builds to minify and obfuscate code.
- **Secure Secrets**: Store API keys in `android/gradle.properties` (not committed) or use Android Keystore for sensitive data.
- **Policy Compliance**: Review [Google Play developer policies](https://play.google.com/about/developer-content-policy/) for compliance.
- **Monitoring**: Use Firebase Crashlytics (already in dependencies) for post-release crash and performance monitoring.