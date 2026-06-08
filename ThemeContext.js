// frontend/context/ThemeContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    // Agar context nahi hai toh default return karo (error nahi)
    return {
      isDarkMode: false,
      colors: {
        primary: '#FF6B6B',
        secondary: '#4ECDC4',
        background: '#F7F9FC',
        surface: '#FFFFFF',
        text: '#2C3E50',
        textSecondary: '#95A5A6',
        border: '#E0E0E0',
        success: '#2ECC71',
        danger: '#E74C3C',
        warning: '#F39C12',
        gray: '#95A5A6',
      },
      toggleTheme: () => {},
      isLoading: false,
    };
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const colors = {
    primary: '#FF6B6B',
    secondary: '#4ECDC4',
    background: isDarkMode ? '#121212' : '#F7F9FC',
    surface: isDarkMode ? '#1E1E1E' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#2C3E50',
    textSecondary: isDarkMode ? '#AAAAAA' : '#95A5A6',
    border: isDarkMode ? '#333333' : '#E0E0E0',
    success: '#2ECC71',
    danger: '#E74C3C',
    warning: '#F39C12',
    white: '#FFFFFF',
    black: '#000000',
    gray: isDarkMode ? '#888888' : '#95A5A6',
  };
  const lightTheme = {
  primary: '#E85D5D',      // Slightly muted red
  secondary: '#3FB8AF',    // Slightly muted teal
  background: '#F9F9F9',
  surface: '#FFFFFF',
  text: '#333333',
  textSecondary: '#888888',
  border: '#E0E0E0',
  success: '#2ECC71',
  danger: '#E74C3C',
  warning: '#F39C12',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#AAAAAA',
};

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme');
      if (savedTheme !== null) {
        setIsDarkMode(savedTheme === 'dark');
      }
    } catch (error) {
      console.error('Error loading theme:', error);
    }
    setIsLoading(false);
  };

  const toggleTheme = async () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    await AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, colors, toggleTheme, isLoading }}>
      {children}
    </ThemeContext.Provider>
  );
};