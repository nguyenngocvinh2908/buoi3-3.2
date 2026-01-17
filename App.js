import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import NotificationScreen from './src/screens/NotificationScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <NotificationScreen />
    </SafeAreaProvider>
  );
}