// frontend/screens/AuthScreen.js
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  Alert, ActivityIndicator, ImageBackground, StatusBar
} from 'react-native';
import { auth } from '../config/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../context/ThemeContext';

export default function AuthScreen({ navigation }) {
  const { colors } = useTheme();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    if (!isLogin && password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      let userCredential;
      if (isLogin) {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
      }
      
      const user = userCredential.user;
      const role = email === 'admin@gmail.com' ? 'admin' : 'user';
      
      await AsyncStorage.setItem('user', JSON.stringify({
        uid: user.uid,
        email: user.email,
        role: role
      }));
      
      navigation.replace('Home');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
    setLoading(false);
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800' }}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />
      
      {/* Dark Overlay - Text ko readable banane ke liye */}
      <View style={{ 
        flex: 1, 
        justifyContent: 'center', 
        padding: 20, 
        backgroundColor: 'rgba(0,0,0,0.55)' 
      }}>
        
        {/* Main White Card */}
        <View style={{ 
          backgroundColor: '#FFFFFF', 
          borderRadius: 40, 
          padding: 28,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.25,
          shadowRadius: 20,
          elevation: 15,
        }}>
          
          {/* App Logo aur Title */}
          <View style={{ alignItems: 'center', marginBottom: 30 }}>
            <View style={{
              backgroundColor: colors.primary + '15',
              width: 80,
              height: 80,
              borderRadius: 40,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 12,
            }}>
              <Text style={{ fontSize: 48 }}>🛍️</Text>
            </View>
            <Text style={{ fontSize: 32, fontWeight: 'bold', color: colors.primary, letterSpacing: 1 }}>
              Smart Shop
            </Text>
            <Text style={{ fontSize: 14, color: '#666', marginTop: 6, letterSpacing: 0.5 }}>
              {isLogin ? 'Welcome back!' : 'Create new account'}
            </Text>
          </View>

          {/* Email Field */}
          <View style={{
            backgroundColor: '#F8F9FA',
            borderRadius: 25,
            marginBottom: 16,
            paddingHorizontal: 18,
            paddingVertical: 4,
            borderWidth: 1,
            borderColor: '#E8ECF0',
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontSize: 22, marginRight: 12 }}>📧</Text>
              <TextInput
                style={{ flex: 1, paddingVertical: 14, fontSize: 16, color: '#1A1A1A' }}
                placeholder="Email address"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>
          </View>

          {/* Password Field */}
          <View style={{
            backgroundColor: '#F8F9FA',
            borderRadius: 25,
            marginBottom: 24,
            paddingHorizontal: 18,
            paddingVertical: 4,
            borderWidth: 1,
            borderColor: '#E8ECF0',
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontSize: 22, marginRight: 12 }}>🔒</Text>
              <TextInput
                style={{ flex: 1, paddingVertical: 14, fontSize: 16, color: '#1A1A1A' }}
                placeholder="Password"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Text style={{ fontSize: 20, color: '#888' }}>
                  {showPassword ? '🙈' : '👁️'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Login / Signup Button */}
          {loading ? (
            <ActivityIndicator size="large" color={colors.primary} style={{ marginVertical: 16 }} />
          ) : (
            <TouchableOpacity
              style={{
                backgroundColor: colors.primary,
                paddingVertical: 16,
                borderRadius: 30,
                alignItems: 'center',
                marginBottom: 20,
                shadowColor: colors.primary,
                shadowOffset: { width: 0, height: 5 },
                shadowOpacity: 0.3,
                shadowRadius: 10,
                elevation: 6,
              }}
              onPress={handleAuth}
              activeOpacity={0.85}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 }}>
                {isLogin ? '🔓 LOGIN' : '📝 SIGN UP'}
              </Text>
            </TouchableOpacity>
          )}

          {/* Toggle between Login and Signup */}
          <TouchableOpacity
            onPress={() => setIsLogin(!isLogin)}
            style={{ alignItems: 'center', paddingVertical: 8 }}
            activeOpacity={0.7}
          >
            <Text style={{ color: colors.primary, fontSize: 14, fontWeight: '600' }}>
              {isLogin ? "✨ Don't have an account? Sign Up" : "✨ Already have an account? Login"}
            </Text>
          </TouchableOpacity>

          {/* Admin Access Hint */}
          <View style={{ 
            marginTop: 20, 
            paddingTop: 15, 
            borderTopWidth: 1, 
            borderTopColor: '#E8ECF0',
            alignItems: 'center',
          }}>
            <Text style={{ fontSize: 11, color: '#A0A0A0' }}>
              🔐 Use 'admin@gmail.com' for Admin Mode
            </Text>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}