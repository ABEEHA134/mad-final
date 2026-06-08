// frontend/screens/CartScreen.js
import React from 'react';
import {
  View, Text, FlatList, Image, TouchableOpacity,
  Alert, StatusBar
} from 'react-native';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';

export default function CartScreen({ navigation }) {
  const { colors } = useTheme();
  const { user } = useAuth();
  const { cartItems, cartTotal, updateQuantity, removeFromCart, cartLoading } = useCart();

  const renderCartItem = ({ item }) => (
    <View style={[globalStyles.card, { 
      flexDirection: 'row', 
      alignItems: 'center', 
      backgroundColor: colors.surface,
      padding: 15,
      marginBottom: 12,
      borderRadius: 20,
    }]}>
      <Image
        source={{ uri: item.image || 'https://via.placeholder.com/60' }}
        style={{ width: 60, height: 60, borderRadius: 12 }}
      />
      
      <View style={{ flex: 1, marginLeft: 15 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors.text }}>{item.name}</Text>
        <Text style={{ fontSize: 15, fontWeight: '600', color: colors.primary, marginTop: 4 }}>Rs. {item.price}</Text>
      </View>
      
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity
          style={{ backgroundColor: colors.gray, padding: 8, borderRadius: 8 }}
          onPress={() => updateQuantity(item, item.quantity - 1)}
        >
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#FFF' }}>−</Text>
        </TouchableOpacity>
        
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginHorizontal: 15, color: colors.text }}>{item.quantity}</Text>
        
        <TouchableOpacity
          style={{ backgroundColor: colors.primary, padding: 8, borderRadius: 8 }}
          onPress={() => updateQuantity(item, item.quantity + 1)}
        >
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#FFF' }}>+</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={{ marginLeft: 15 }}
          onPress={() => removeFromCart(item)}
        >
          <Text style={{ fontSize: 22 }}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Beautiful Empty Cart State
  if (cartItems.length === 0) {
    return (
      <View style={[globalStyles.container, { backgroundColor: colors.background }]}>
        <StatusBar backgroundColor={colors.primary} />
        
        {/* Header */}
        <View style={{ 
          backgroundColor: colors.primary, 
          paddingTop: 55, 
          paddingBottom: 20, 
          paddingHorizontal: 20,
          borderBottomLeftRadius: 25,
          borderBottomRightRadius: 25,
        }}>
          <Text style={{ fontSize: 24, color: '#FFFFFF', fontWeight: 'bold' }}>🛒 My Cart</Text>
          <Text style={{ fontSize: 14, color: '#FFFFFF', marginTop: 5, opacity: 0.9 }}>Your shopping cart</Text>
        </View>
        
        {/* Empty Cart Beautiful Design */}
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 }}>
          
          {/* Animated Cart Icon */}
          <View style={{ 
            backgroundColor: colors.surface,
            width: 140, 
            height: 140, 
            borderRadius: 70,
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 8,
            elevation: 5,
            marginBottom: 30,
          }}>
            <Text style={{ fontSize: 70 }}>🛍️</Text>
          </View>
          
          {/* Empty Cart Message */}
          <Text style={{ 
            fontSize: 28, 
            fontWeight: 'bold', 
            color: colors.text,
            marginBottom: 10,
          }}>Your Cart is Empty!</Text>
          
          <Text style={{ 
            fontSize: 16, 
            color: colors.textSecondary,
            textAlign: 'center',
            marginBottom: 30,
            paddingHorizontal: 20,
          }}>
            Looks like you haven't added any items to your cart yet.
            Start shopping to add items!
          </Text>
          
          {/* Start Shopping Button */}
          <TouchableOpacity
            style={{
              backgroundColor: colors.primary,
              paddingHorizontal: 40,
              paddingVertical: 16,
              borderRadius: 30,
              flexDirection: 'row',
              alignItems: 'center',
              shadowColor: colors.primary,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 5,
            }}
            onPress={() => navigation.navigate('ProductsTab')}
          >
            <Text style={{ fontSize: 22, marginRight: 10 }}>🛒</Text>
            <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' }}>Start Shopping</Text>
          </TouchableOpacity>
          
          {/* Shopping List Suggestions */}
          <View style={{ marginTop: 50, alignItems: 'center' }}>
            <Text style={{ fontSize: 14, color: colors.textSecondary, marginBottom: 15 }}>✨ Popular Categories ✨</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
              <TouchableOpacity 
                style={{ backgroundColor: colors.surface, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, margin: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 }}
                onPress={() => navigation.navigate('ProductsTab', { category: 'Women' })}
              >
                <Text style={{ color: colors.primary }}>👗 Women</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={{ backgroundColor: colors.surface, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, margin: 5 }}
                onPress={() => navigation.navigate('ProductsTab', { category: 'Men' })}
              >
                <Text style={{ color: colors.primary }}>👔 Men</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={{ backgroundColor: colors.surface, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, margin: 5 }}
                onPress={() => navigation.navigate('ProductsTab', { category: 'Fragrance' })}
              >
                <Text style={{ color: colors.primary }}>🌸 Fragrance</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={{ backgroundColor: colors.surface, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, margin: 5 }}
                onPress={() => navigation.navigate('ProductsTab', { category: 'Sale' })}
              >
                <Text style={{ color: colors.primary }}>🔥 Sale</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  }

  // Cart with items
  return (
    <View style={[globalStyles.container, { backgroundColor: colors.background }]}>
      <StatusBar backgroundColor={colors.primary} />
      
      {/* Header */}
      <View style={{ 
        backgroundColor: colors.primary, 
        paddingTop: 55, 
        paddingBottom: 20, 
        paddingHorizontal: 20,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
      }}>
        <Text style={{ fontSize: 24, color: '#FFFFFF', fontWeight: 'bold' }}>🛒 My Cart</Text>
        <Text style={{ fontSize: 14, color: '#FFFFFF', marginTop: 5, opacity: 0.9 }}>
          {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
        </Text>
      </View>
      
      <FlatList
        data={cartItems}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 15, paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
      
      {/* Footer with Total and Checkout */}
      <View style={{ 
        padding: 20, 
        borderTopWidth: 1, 
        borderTopColor: colors.border, 
        backgroundColor: colors.surface,
        paddingBottom: 30,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.text }}>Total Amount:</Text>
          <Text style={{ fontSize: 22, fontWeight: 'bold', color: colors.primary }}>Rs. {cartTotal}</Text>
        </View>
        
        <TouchableOpacity
          style={{
            backgroundColor: colors.success,
            paddingVertical: 16,
            borderRadius: 30,
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'center',
            shadowColor: colors.success,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 4,
          }}
          onPress={() => navigation.navigate('Checkout')}
        >
          <Text style={{ fontSize: 22, marginRight: 10 }}>✅</Text>
          <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' }}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}