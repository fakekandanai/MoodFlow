# MoodFlow - Mood Tracking App

A beautiful and functional mood tracking mobile app built with React Native and Expo.

## Features

- **Mood Logging**: Log your mood with emoji selection (5 levels from Terrible to Amazing)
- **Activity Tracking**: Tag activities associated with your mood
- **Notes**: Add personal notes to each mood entry
- **Calendar View**: Visualize your mood history on a calendar
- **Statistics & Charts**: View mood trends, distributions, and activity correlations
- **AI-like Insights**: Get personalized insights based on your mood patterns
- **Reminders**: Set daily notifications to remind you to log your mood
- **Offline Support**: All data is stored locally on your device

## Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo CLI
- Expo Go app on your mobile device (for testing)

## Installation

1. Navigate to the MoodFlow directory:
   ```bash
   cd MoodFlow
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create placeholder assets (required for Expo):
   ```bash
   mkdir -p assets
   ```
   
   You'll need to add the following image files to the `assets` folder:
   - `icon.png` (1024x1024) - App icon
   - `splash.png` (1284x2778) - Splash screen
   - `adaptive-icon.png` (1024x1024) - Android adaptive icon
   - `favicon.png` (48x48) - Web favicon
   - `notification-icon.png` (96x96) - Notification icon

   For quick testing, you can use any PNG images of appropriate sizes.

## Running the App

1. Start the Expo development server:
   ```bash
   npx expo start
   ```

2. Running options:
   - **On your phone**: Scan the QR code with Expo Go app (iOS/Android)
   - **iOS Simulator**: Press `i` (macOS only, requires Xcode)
   - **Android Emulator**: Press `a` (requires Android Studio)
   - **Web browser**: Press `w`

## Project Structure

```
MoodFlow/
├── App.js                 # Main app entry point
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ActivitySelector.js
│   │   ├── Button.js
│   │   ├── MoodCard.js
│   │   ├── MoodSelector.js
│   │   ├── NoteInput.js
│   │   └── StatCard.js
│   ├── constants/
│   │   └── theme.js       # Colors, fonts, sizes
│   ├── context/
│   │   └── MoodContext.js # Global state & storage
│   ├── navigation/
│   │   └── AppNavigator.js
│   └── screens/
│       ├── CalendarScreen.js
│       ├── HomeScreen.js
│       ├── InsightsScreen.js
│       ├── RemindersScreen.js
│       ├── SettingsScreen.js
│       └── StatsScreen.js
└── assets/                # App icons and images
```

## Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform and tooling
- **React Navigation** - Navigation library
- **AsyncStorage** - Local data persistence
- **react-native-chart-kit** - Charts and graphs
- **date-fns** - Date manipulation
- **expo-notifications** - Push notifications

## Data Privacy

All mood data is stored locally on your device using AsyncStorage. No data is sent to external servers.

## Troubleshooting

### "Unable to find expo" error
Run: `npm install -g expo-cli`

### Metro bundler issues
Clear cache: `npx expo start --clear`

### Dependency issues
Delete node_modules and reinstall:
```bash
rm -rf node_modules
npm install
```

## Building for Production

### Android APK
```bash
npx expo build:android
```

### iOS IPA
```bash
npx expo build:ios
```

### Using EAS Build (recommended)
```bash
npm install -g eas-cli
eas build --platform all
```
