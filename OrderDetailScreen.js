// frontend/screens/OrderDetailScreen.js
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../context/ThemeContext';

export default function OrderDetailScreen({ route, navigation }) {
  const { order } = route.params;
  const { colors } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar backgroundColor={colors.primary} />
      <View style={{ backgroundColor: colors.primary, padding: 20 }}>
       
        <Text style={{ fontSize: 24, color: '#FFF', fontWeight: 'bold' }}>Order Details</Text>
        <Text style={{ fontSize: 14, color: '#FFF', opacity: 0.8, marginTop: 5 }}>
          {order.invoiceId}
        </Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={{ backgroundColor: colors.surface, borderRadius: 15, padding: 15, marginBottom: 15 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.text, marginBottom: 10 }}>Customer Info</Text>
          <Text style={{ color: colors.text }}>Name: {order.customerName}</Text>
          <Text style={{ color: colors.text, marginTop: 5 }}>Address: {order.customerAddress}</Text>
          <Text style={{ color: colors.text, marginTop: 5 }}>Phone: {order.customerPhone}</Text>
        </View>
        <View style={{ backgroundColor: colors.surface, borderRadius: 15, padding: 15, marginBottom: 15 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.text, marginBottom: 10 }}>Items</Text>
          {order.items?.map((item, idx) => (
            <View key={idx} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ color: colors.text }}>{item.name} x {item.quantity}</Text>
              <Text style={{ color: colors.primary }}>Rs. {item.total}</Text>
            </View>
          ))}
          <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 10 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors.text }}>Total</Text>
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors.primary }}>Rs. {order.totalAmount}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}