
import React, { useState, useEffect } from 'react';

import SplashScreen from './components/SplashScreen';
import HomeScreen from './components/HomeScreen';
import GameScreen from './components/GameScreen';

export default function App() {

  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState('home');

  // Splash screen timer
  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);

  }, []);

  // Display Splash Screen
  if (loading) {
    return <SplashScreen />;
  }

  // Display Home Screen
  if (screen === 'home') {
    return (
      <HomeScreen
        onPlay={() => setScreen('game')}
      />
    );
  }

  // Display Game Screen
  if (screen === 'game') {
    return (
      <GameScreen
        onBack={() => setScreen('home')}
      />
    );
  }

  return null;
}
