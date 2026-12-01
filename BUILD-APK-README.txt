HisabPro User App — Separate Android APK Build Kit (in.hisabpro.user)
================================================================

This package contains the compiled HisabPro User App bundle (`www/`),
its dedicated Capacitor config (`capacitor.config.ts` with appId `in.hisabpro.user`),
and the GitHub Actions workflow (`.github/workflows/build-apks.yml`).

Option A — Build APK locally with Node.js + Java 17 + Android SDK:
  1. npm init -y
  2. npm install @capacitor/core @capacitor/cli @capacitor/android
  3. npx cap add android
  4. npx cap sync android
  5. cd android && ./gradlew assembleDebug
     (Output: android/app/build/outputs/apk/debug/app-debug.apk)

Option B — Build signed release APK in Android Studio:
  1. Run steps 1-4 above
  2. npx cap open android
  3. Build -> Generate Signed Bundle / APK -> APK

Option C — Auto-build both User & Admin APKs on GitHub Actions:
  Push the full repository with `.github/workflows/build-apks.yml`
  and run workflow "Build Separate User & Admin Android APKs".
