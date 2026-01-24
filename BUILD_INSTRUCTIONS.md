# Build Instructions

Since the automated build tools are currently unavailable in this environment (missing Node.js/npm), please follow these steps manually to build and run your mobile application.

## Prerequisites
1. **Install Node.js**: Download and install from [nodejs.org](https://nodejs.org/).
2. **Restart Terminal/IDE**: Close and reopen your editor or terminal to ensure `npm` is recognized.

## Build Steps
Run the following commands in your terminal (at `c:/Users/arnab/OneDrive/Desktop/Deepfake/Deepfake_Dec/`):

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Build Web Assets**
   This compiles your React code into the `dist` folder.
   ```bash
   npm run build
   ```

3. **Initialize Mobile Project**
   This adds the Android platform to your project.
   ```bash
   npx cap add android
   ```

4. **Sync Assets**
   This copies the built web assets to the Android project.
   ```bash
   npx cap sync
   ```

5. **Open Android Studio**
   This opens the native Android project. From there, you can press the "Run" (Play) button to launch the app on an emulator or device.
   ```bash
   npx cap open android
   ```

## Troubleshooting
- If `npx cap open android` fails, make sure you have **Android Studio** installed and configured.
- If you see "Gradle" errors, they usually resolve themselves by letting Android Studio finish its initial sync.
