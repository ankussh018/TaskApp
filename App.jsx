import React, { useState, useEffect } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CartProvider } from './src/context/CartContext';
import AppNavigation from './src/navigation/Navigation';
import GetStartedScreen from './src/screens/GetStartedScreen';

export default function App() {
  const [showGetStarted, setShowGetStarted] = useState(true);

  // Simulate app loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGetStarted(false);
    }, 3000); // Show get started screen for 3 seconds

    return () => clearTimeout(timer);
  }, []);

  if (showGetStarted) {
    return (
      <SafeAreaProvider>
        <StatusBar backgroundColor="#e74c3c" barStyle="light-content" />
        <GetStartedScreen onFinish={() => setShowGetStarted(false)} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar backgroundColor="#e74c3c" barStyle="light-content" />
      <CartProvider>
        <AppNavigation />
      </CartProvider>
    </SafeAreaProvider>
  );
}
