// Capacitor config for building the HisabPro User (Customer / Business Owner) Android APK
// Usage: npm run build:user && npx cap sync android && cd android && ./gradlew assembleRelease
const userCapacitorConfig = {
  appId: 'in.hisabpro.user',
  appName: 'HisabPro',
  webDir: 'www',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https',
  },
  android: {
    buildOptions: {
      keystorePath: 'hisabpro-release.keystore',
      keystoreAlias: 'hisabpro-user',
    },
  },
};

export default userCapacitorConfig;
