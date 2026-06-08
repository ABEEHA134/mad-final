// frontend/screens/SplashScreen.js
import React, { useEffect } from 'react';
import { View, Text, StatusBar } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function SplashScreen({ navigation }) {
  const { colors } = useTheme();

  useEffect(() => {
    setTimeout(() => {
      navigation.replace('Auth');
    }, 3000);
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
      <StatusBar backgroundColor={colors.primary} />
      <Text style={{ fontSize: 48 }}>🛍️</Text>
      <Text style={{ fontSize: 32, fontWeight: 'bold', color: colors.primary, marginTop: 20 }}>
        Smart Shop
      </Text>
      <Text style={{ fontSize: 16, color: colors.gray, marginTop: 10 }}>
        Your One-Stop Shopping Destination
      </Text>
    </View>
  );
}