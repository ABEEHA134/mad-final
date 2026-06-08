// frontend/screens/SettingsScreen.js
import React from 'react';
import {
  View, Text, TouchableOpacity, Switch, Alert, StatusBar, ScrollView
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '../config/firebase';

export default function SettingsScreen({ navigation }) {
  const { user, logout } = useAuth();
  const { isDarkMode, colors, toggleTheme } = useTheme();

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await auth.signOut();
            await AsyncStorage.removeItem('user');
            await AsyncStorage.removeItem('theme');
            navigation.replace('Auth');
          }
        }
      ]
    );
  };

  const menuItems = [
      { icon: '👤', title: 'Account', value: user?.email, onPress: () => {} },
      { icon: '📋', title: 'My Orders', onPress: () => navigation.navigate('OrderHistory') },
      { icon: '📍', title: 'Shipping Address', onPress: () => Alert.alert('Coming Soon', 'Add multiple addresses feature coming soon!') },
      { icon: '🔔', title: 'Notifications', onPress: () => Alert.alert('Coming Soon', 'Notification preferences coming soon!') },
    ];

  return (
    <ScrollView 
      style={{ flex: 1, backgroundColor: colors.background }}
      showsVerticalScrollIndicator={true}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />
      
      {/* Header with proper padding */}
      <View style={{ 
        backgroundColor: colors.primary, 
        paddingTop: 55, 
        paddingBottom: 20, 
        paddingHorizontal: 20,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
      }}>
        <Text style={{ fontSize: 24, color: '#FFFFFF', fontWeight: 'bold' }}>⚙️ Settings</Text>
        <Text style={{ fontSize: 14, color: '#FFFFFF', marginTop: 5, opacity: 0.9 }}>Manage your preferences</Text>
      </View>

      {/* Profile Section */}
      <View style={{ alignItems: 'center', marginTop: 30, marginBottom: 20 }}>
        <View style={{ 
          backgroundColor: colors.primary, 
          width: 90, 
          height: 90, 
          borderRadius: 45, 
          justifyContent: 'center', 
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.2,
          shadowRadius: 5,
          elevation: 5,
        }}>
          <Text style={{ fontSize: 45, color: '#FFFFFF' }}>👤</Text>
        </View>
        <Text style={{ fontSize: 22, fontWeight: 'bold', color: colors.text, marginTop: 12 }}>
          {user?.email?.split('@')[0]}
        </Text>
        <Text style={{ fontSize: 14, color: colors.textSecondary }}>{user?.email}</Text>
        <View style={{ 
          backgroundColor: user?.role === 'admin' ? colors.success : colors.secondary, 
          paddingHorizontal: 16, 
          paddingVertical: 5, 
          borderRadius: 20, 
          marginTop: 10 
        }}>
          <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' }}>
            {user?.role === 'admin' ? '👑 ADMIN' : '🛒 USER'}
          </Text>
        </View>
      </View>

      {/* Menu Items */}
      <View style={{ paddingHorizontal: 20 }}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 16,
              borderBottomWidth: 1,
              borderBottomColor: colors.border,
            }}
            onPress={item.onPress}
          >
            <Text style={{ fontSize: 28, width: 40, textAlign: 'center' }}>{item.icon}</Text>
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={{ fontSize: 16, fontWeight: '500', color: colors.text }}>{item.title}</Text>
              {item.value && (
                <Text style={{ fontSize: 13, color: colors.textSecondary, marginTop: 2 }}>{item.value}</Text>
              )}
            </View>
            <Text style={{ fontSize: 18, color: colors.textSecondary }}>›</Text>
          </TouchableOpacity>
        ))}

        {/* Dark/Light Mode Toggle */}
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: 28, width: 40, textAlign: 'center' }}>🌙</Text>
            <Text style={{ fontSize: 16, fontWeight: '500', color: colors.text, marginLeft: 15 }}>Dark Mode</Text>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleTheme}
            trackColor={{ false: '#767577', true: colors.primary }}
            thumbColor={isDarkMode ? '#FFFFFF' : '#f4f3f4'}
          />
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={{
            backgroundColor: colors.danger,
            padding: 16,
            borderRadius: 12,
            alignItems: 'center',
            marginTop: 30,
            marginBottom: 40,
            flexDirection: 'row',
            justifyContent: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
          }}
          onPress={handleLogout}
        >
          <Text style={{ fontSize: 22, color: '#FFFFFF' }}>🚪</Text>
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', marginLeft: 10 }}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}