// frontend/screens/HomeScreen.js
import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image, StatusBar
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const categories = [
  { id: 1, name: 'Women', icon: '👗', color: '#FF6B6B' },
  { id: 2, name: 'Men', icon: '👔', color: '#4ECDC4' },
  { id: 3, name: 'Fragrance', icon: '🌸', color: '#F39C12' },
  { id: 4, name: 'Sale', icon: '🔥', color: '#E74C3C' },
];

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { colors } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar backgroundColor={colors.primary} />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Header with extra top padding */}
        <View style={{ 
          backgroundColor: colors.primary, 
          paddingTop: 55,  // ✅ Ye line badhane se header neeche aayega
          paddingBottom: 20, 
          paddingHorizontal: 20,
          borderBottomLeftRadius: 30, 
          borderBottomRightRadius: 30 
        }}>
          <Text style={{ fontSize: 28, color: '#FFFFFF', fontWeight: 'bold' }}>
            Hello, {user?.email?.split('@')[0]} 👋
          </Text>
          <Text style={{ fontSize: 16, color: '#FFFFFF', marginTop: 5, opacity: 0.9 }}>
            Welcome to Smart Shop!
          </Text>
        </View>

        {/* Banner Section - Aapki choose ki hui image */}
        <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 }}>
          <Image
            source={{ uri: 'https://img.freepik.com/free-vector/super-sale-banner-template-with-3d-text_1361-1676.jpg' }}
            style={{ width: '100%', height: 150, borderRadius: 20 }}
            resizeMode="cover"
          />
        </View>

        {/* Categories Section */}
        <View style={{ paddingHorizontal: 20, paddingBottom: 30 }}>
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: colors.text, marginBottom: 15 }}>
            Shop by Category
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={{
                  width: '48%',
                  backgroundColor: cat.color,
                  padding: 20,
                  borderRadius: 15,
                  alignItems: 'center',
                  marginBottom: 15,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                }}
                onPress={() => navigation.navigate('Category', { category: cat.name })}
              >
                <Text style={{ fontSize: 40 }}>{cat.icon}</Text>
                <Text style={{ fontSize: 18, color: '#FFFFFF', fontWeight: 'bold', marginTop: 10 }}>
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </ScrollView>
    </View>
  );
}