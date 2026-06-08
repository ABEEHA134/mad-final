// frontend/screens/CategoryScreen.js - Beautiful Subcategories with Icons
import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StatusBar } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const subcategories = {
  Women: [
    { name: 'Summer', icon: '☀️', color: '#FF9F43' },
    { name: 'Winter', icon: '❄️', color: '#54A0FF' },
    { name: 'Stitch', icon: '🪡', color: '#5F27CD' },
    { name: 'Unstitch', icon: '📏', color: '#00CEC9' }
  ],
  Men: [
    { name: 'Summer', icon: '☀️', color: '#FF9F43' },
    { name: 'Winter', icon: '❄️', color: '#54A0FF' },
    { name: 'Stitch', icon: '👔', color: '#5F27CD' },
    { name: 'Unstitch', icon: '📏', color: '#00CEC9' }
  ],
  Fragrance: [
    { name: 'Male', icon: '👨', color: '#6C5CE7' },
    { name: 'Female', icon: '👩', color: '#FD79A8' }
  ],
  Sale: [
    { name: 'Discounted Products', icon: '🔥', color: '#E17055' }
  ],
};

export default function CategoryScreen({ route, navigation }) {
  const { category } = route.params;
  const { colors } = useTheme();
  const subcatList = subcategories[category] || [];

  const handleSubcategoryPress = (subcategory) => {
    navigation.navigate('Products', { 
      category: category, 
      subcategory: subcategory.name 
    });
  };

  const renderSubcategory = ({ item }) => (
    <TouchableOpacity
      style={{
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 20,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
        borderLeftWidth: 5,
        borderLeftColor: item.color,
      }}
      onPress={() => handleSubcategoryPress(item)}
      activeOpacity={0.7}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
        <View style={{
          backgroundColor: item.color + '20',
          width: 50,
          height: 50,
          borderRadius: 25,
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: 15,
        }}>
          <Text style={{ fontSize: 28 }}>{item.icon}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.text }}>
            {item.name}
          </Text>
          <Text style={{ fontSize: 12, color: colors.textSecondary, marginTop: 2 }}>
            {category} → {item.name}
          </Text>
        </View>
      </View>
      <View style={{
        backgroundColor: colors.primary,
        width: 35,
        height: 35,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <Text style={{ fontSize: 18, color: '#FFF' }}>→</Text>
      </View>
    </TouchableOpacity>
  );

  // Category header icon and color
  const getCategoryIcon = () => {
    switch(category) {
      case 'Women': return { icon: '👗', color: '#FF6B6B' };
      case 'Men': return { icon: '👔', color: '#4ECDC4' };
      case 'Fragrance': return { icon: '🌸', color: '#F39C12' };
      case 'Sale': return { icon: '🔥', color: '#E74C3C' };
      default: return { icon: '🛍️', color: colors.primary };
    }
  };

  const categoryInfo = getCategoryIcon();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar backgroundColor={colors.primary} />
      
      {/* Header */}
      <View style={{ 
        backgroundColor: colors.primary, 
        paddingTop: 55, 
        paddingBottom: 25, 
        paddingHorizontal: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
      }}>
        
        
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ fontSize: 45, marginRight: 15 }}>{categoryInfo.icon}</Text>
          <View>
            <Text style={{ fontSize: 28, color: '#FFF', fontWeight: 'bold' }}>{category}</Text>
            <Text style={{ fontSize: 14, color: '#FFF', opacity: 0.9, marginTop: 4 }}>
              Choose a subcategory
            </Text>
          </View>
        </View>
      </View>

      {/* Subcategories List */}
      <FlatList
        data={subcatList}
        renderItem={renderSubcategory}
        keyExtractor={(item) => item.name}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 50 }}>
            <Text style={{ fontSize: 50 }}>📭</Text>
            <Text style={{ fontSize: 18, color: colors.gray, marginTop: 10 }}>No subcategories found</Text>
          </View>
        }
      />
    </View>
  );
}