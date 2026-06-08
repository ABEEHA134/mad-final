// frontend/navigation/AppNavigator.js - Complete with Back Button
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, Platform, TouchableOpacity } from 'react-native';

import SplashScreen from '../screens/SplashScreen';
import AuthScreen from '../screens/AuthScreen';
import HomeScreen from '../screens/HomeScreen';
import CategoryScreen from '../screens/CategoryScreen';
import ProductListingScreen from '../screens/ProductListingScreen';
import CartScreen from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import SettingsScreen from '../screens/SettingsScreen';
import OrderHistoryScreen from '../screens/OrderHistoryScreen';
import OrderDetailScreen from '../screens/OrderDetailScreen';

import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator
function HomeTabs() {
  const { colors } = useTheme();
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color }) => {
          let iconText = '';
          if (route.name === 'HomeTab') iconText = '🏠';
          else if (route.name === 'ProductsTab') iconText = '📦';
          else if (route.name === 'CartTab') iconText = '🛒';
          else if (route.name === 'SettingsTab') iconText = '⚙️';
          
          return (
            <Text style={{ fontSize: 24, color: color }}>
              {iconText}
            </Text>
          );
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: Platform.OS === 'ios' ? 85 : 70,
          paddingBottom: Platform.OS === 'ios' ? 25 : 15,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          marginBottom: Platform.OS === 'ios' ? 5 : 3,
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen 
        name="ProductsTab" 
        component={ProductListingScreen} 
        options={{ title: 'Products' }}
        initialParams={{ category: 'All', subcategory: null }}
      />
      <Tab.Screen name="CartTab" component={CartScreen} options={{ title: 'Cart' }} />
      <Tab.Screen name="SettingsTab" component={SettingsScreen} options={{ title: 'Settings' }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { user, loading } = useAuth();
  const { colors } = useTheme();

  if (loading) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator 
        screenOptions={({ navigation }) => ({
          // ✅ Header style for all screens
          headerStyle: {
            backgroundColor: colors.primary,
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          // ✅ Custom back button
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Text style={{ fontSize: 24, color: '#FFFFFF' }}>←</Text>
            </TouchableOpacity>
          ),
        })}
      >
        {/* ✅ No header for these screens */}
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeTabs} options={{ headerShown: false }} />
        
        {/* ✅ Header with back button for these screens */}
        <Stack.Screen 
          name="Category" 
          component={CategoryScreen} 
          options={{ 
            title: 'Categories',
            headerShown: true,
          }} 
        />
        
        <Stack.Screen 
          name="Products" 
          component={ProductListingScreen} 
          options={{ 
            title: 'Products',
            headerShown: true,
          }} 
        />
        
        <Stack.Screen 
          name="Checkout" 
          component={CheckoutScreen} 
          options={{ 
            title: 'Checkout',
            headerShown: true,
          }} 
        />
        
        <Stack.Screen 
          name="OrderHistory" 
          component={OrderHistoryScreen} 
          options={{ 
            title: 'Order History',
            headerShown: true,
          }} 
        />
        
        <Stack.Screen 
          name="OrderDetail" 
          component={OrderDetailScreen} 
          options={{ 
            title: 'Order Details',
            headerShown: true,
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}