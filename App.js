import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MoodProvider } from './src/context/MoodContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <MoodProvider>
          <StatusBar style="dark" />
          <AppNavigator />
        </MoodProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
