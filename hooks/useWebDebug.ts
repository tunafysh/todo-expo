import { useEffect } from 'react';
import { Platform } from 'react-native';

export function useWebDebug() {
  useEffect(() => {
    if (Platform.OS === 'web') {
      console.log('🌐 Running on Web');
      console.log('📦 React Native Paper loaded');
      console.log('🔴 Redux store initialized');
      console.log('✅ App mounted successfully');
    }
  }, []);
}
