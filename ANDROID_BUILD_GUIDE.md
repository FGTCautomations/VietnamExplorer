# Leo Loves Travel - Android App Build Guide

Your Vietnam travel web app has been successfully converted into an Android application using Capacitor!

## What Was Done

1. **Capacitor Installation**: Installed Capacitor core, CLI, and Android platform with mobile plugins:
   - Camera access for photo recognition
   - Geolocation for location-based features
   - Network status monitoring
   - Filesystem access for photo storage
   - Preferences for local data storage

2. **Android Configuration**:
   - Added Android platform to the project
   - Configured permissions in AndroidManifest.xml:
     - Camera access
     - Location services (GPS)
     - Storage (photos/files)
     - Network state
   - Set up proper Android app configuration

3. **Build Scripts**: Added convenient npm scripts for Android development

## Requirements

Before building the Android app, ensure you have:

1. **Android Studio** installed (download from https://developer.android.com/studio)
2. **Java Development Kit (JDK)** - version 17 or higher
3. **Android SDK** - Install via Android Studio
4. **Gradle** - Usually comes with Android Studio

### Setting up Android Studio

1. Download and install Android Studio
2. Open Android Studio and go to: Tools > SDK Manager
3. Install:
   - Android SDK Platform (API 33 or higher recommended)
   - Android SDK Build-Tools
   - Android Emulator (optional, for testing)
4. Accept all SDK licenses

## How to Build and Run

### Option 1: Build and Open in Android Studio (Recommended)

```bash
npm run android:build
```

This will:
1. Build the web app
2. Sync assets with Android project
3. Open Android Studio with your project

Then in Android Studio:
- Click the green "Run" button (▶) to build and deploy to a connected device or emulator
- Or use Build > Build Bundle(s) / APK(s) > Build APK(s) to create an installable APK

### Option 2: Direct Build and Run

```bash
npm run mobile:run
```

This requires a connected Android device or running emulator.

### Option 3: Manual Steps

```bash
# 1. Build the web app
npm run build:mobile

# 2. Sync with Android
npx cap sync android

# 3. Open in Android Studio
npx cap open android
```

## Available Scripts

- `npm run build:mobile` - Build the web app for mobile
- `npm run android:build` - Build and open in Android Studio
- `npm run android:sync` - Sync web assets with Android
- `npm run android:open` - Open project in Android Studio
- `npm run mobile:sync` - Build and sync
- `npm run mobile:run` - Build, sync, and run on device/emulator

## Project Structure

```
VietnamExplorer/
├── android/                 # Native Android project
│   ├── app/
│   │   └── src/main/
│   │       ├── AndroidManifest.xml  # App permissions and config
│   │       └── assets/public/       # Web app assets
│   └── build.gradle
├── client/                  # React web app source
├── dist/public/            # Built web app (copied to Android)
├── capacitor.config.ts     # Capacitor configuration
└── package.json            # Added Android build scripts
```

## Building a Release APK

### Debug APK (for testing)

In Android Studio:
1. Build > Build Bundle(s) / APK(s) > Build APK(s)
2. APK will be in: `android/app/build/outputs/apk/debug/`

### Release APK (for distribution)

1. **Generate a signing key** (first time only):
```bash
cd android
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

2. **Configure signing** in `android/app/build.gradle`:
```gradle
android {
    signingConfigs {
        release {
            storeFile file('my-release-key.keystore')
            storePassword 'your-password'
            keyAlias 'my-key-alias'
            keyPassword 'your-password'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
```

3. **Build release APK**:
```bash
cd android
./gradlew assembleRelease
```

Release APK will be in: `android/app/build/outputs/apk/release/`

## Testing the App

### Using an Emulator

1. In Android Studio: Tools > Device Manager
2. Create a new virtual device
3. Select a device definition and system image
4. Start the emulator
5. Run the app with `npm run mobile:run`

### Using a Physical Device

1. Enable Developer Options on your Android device:
   - Go to Settings > About Phone
   - Tap "Build Number" 7 times
2. Enable USB Debugging:
   - Go to Settings > Developer Options
   - Enable "USB Debugging"
3. Connect device via USB
4. Run `npm run mobile:run`

## App Features

The Android app includes all web app features:
- Multi-language support (English, Vietnamese, Chinese, Spanish, French)
- Destination browsing and details
- Attraction information
- Restaurant recommendations with Google ratings
- Festival calendar
- Camera recognition for landmarks
- Offline support
- Itinerary management
- Currency converter
- Photo gallery
- Chat interface
- Admin management (for admin users)

## Mobile-Specific Enhancements

The app automatically uses native mobile features when available:
- Native camera for photo capture
- GPS location services
- Native file storage
- Network connectivity detection
- Mobile-optimized UI (via responsive design)

## Troubleshooting

### Build fails with "SDK not found"
- Install Android SDK via Android Studio
- Set ANDROID_HOME environment variable:
  ```bash
  # Windows
  setx ANDROID_HOME "C:\Users\YourUsername\AppData\Local\Android\Sdk"

  # Mac/Linux
  export ANDROID_HOME=$HOME/Library/Android/sdk
  ```

### "Gradle build failed"
- Open Android Studio
- File > Invalidate Caches / Restart
- Try building again

### App crashes on startup
- Check Android Studio Logcat for error messages
- Ensure all permissions are granted
- Rebuild the app: `npm run android:build`

### Web assets not updating
- Run `npm run mobile:sync` to sync latest changes
- Clean build in Android Studio: Build > Clean Project

## Performance Tips

1. **Optimize images**: Use WebP format for better performance
2. **Code splitting**: Consider lazy loading routes
3. **Bundle size**: The build warning suggests the main bundle is large - consider code splitting
4. **Offline caching**: Configure service workers for better offline experience

## Publishing to Google Play Store

1. Create a Google Play Developer account
2. Build a signed release APK (see above)
3. Create app listing in Play Console
4. Upload APK
5. Fill in store listing details
6. Submit for review

## Support

For Capacitor issues, see: https://capacitorjs.com/docs
For Android development help: https://developer.android.com/docs

---

**Your app is ready to build!** Run `npm run android:build` to get started.
