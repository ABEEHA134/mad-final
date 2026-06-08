// frontend/components/ProductCard.js
import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function ProductCard({ product, isAdmin, onEdit, onDelete, onAddToCart }) {
  const { colors } = useTheme();

  return (
    <View style={{ backgroundColor: colors.surface, borderRadius: 15, padding: 15, margin: 8, flex: 1, elevation: 3 }}>
      <Image source={{ uri: product.image || 'https://via.placeholder.com/150' }} style={{ width: '100%', height: 150, borderRadius: 10 }} />
      <Text style={{ fontSize: 16, fontWeight: 'bold', marginTop: 10, color: colors.text }}>{product.name}</Text>
      <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.primary }}>Rs. {product.price}</Text>
      <Text style={{ fontSize: 12, color: product.stock > 0 ? colors.success : colors.danger }}>
        {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
      </Text>
      <View style={{ flexDirection: 'row', marginTop: 10 }}>
        {isAdmin ? (
          <>
            <TouchableOpacity style={{ flex: 1, backgroundColor: colors.secondary, padding: 10, borderRadius: 8, marginRight: 5 }} onPress={onEdit}>
              <Text style={{ color: '#FFF', textAlign: 'center' }}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ flex: 1, backgroundColor: colors.danger, padding: 10, borderRadius: 8, marginLeft: 5 }} onPress={onDelete}>
              <Text style={{ color: '#FFF', textAlign: 'center' }}>Delete</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity style={{ flex: 1, backgroundColor: colors.primary, padding: 10, borderRadius: 8 }} onPress={onAddToCart}>
            <Text style={{ color: '#FFF', textAlign: 'center' }}>Add to Cart</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}