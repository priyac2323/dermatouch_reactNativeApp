import React, {useState} from 'react';
import {useSelector} from 'react-redux';
import SplashScreen from '../components/SplashScreen';
import {NavigationContainer} from '@react-navigation/native';
import AppStack from './AppStack';
import AuthStack from './AuthStack';

export default function RootNavigator() {
  const [showSplash, setShowSplash] = useState(true);
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn);

  const handleSplashFinish = () => setShowSplash(false);

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <NavigationContainer>
      {isLoggedIn ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
