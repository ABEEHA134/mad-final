// frontend/screens/OrderHistoryScreen.js - Beautiful Empty State
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StatusBar, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { db } from '../config/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function OrderHistoryScreen({ navigation }) {
  const { user } = useAuth();
  const { colors } = useTheme();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const q = query(
        collection(db, 'orders'),
        where('userId', '==', user?.uid)
      );
      const querySnapshot = await getDocs(q);
      const ordersData = [];
      querySnapshot.forEach((doc) => {
        ordersData.push({ id: doc.id, ...doc.data() });
      });
      ordersData.sort((a, b) => new Date(b.date) - new Date(a.date));
      setOrders(ordersData);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
    setLoading(false);
  };

  const renderOrder = ({ item }) => (
    <TouchableOpacity
      style={{
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 16,
        marginBottom: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
      }}
      onPress={() => navigation.navigate('OrderDetail', { order: item })}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
        <Text style={{ fontSize: 15, fontWeight: 'bold', color: colors.primary }}>
          🧾 {item.invoiceId}
        </Text>
        <Text style={{ fontSize: 13, color: colors.textSecondary }}>
          {item.date?.split('T')[0]}
        </Text>
      </View>
      <Text style={{ fontSize: 15, color: colors.text, fontWeight: '500' }}>{item.customerName}</Text>
      <Text style={{ fontSize: 13, color: colors.textSecondary, marginTop: 4 }}>📦 {item.items?.length} items</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors.text }}>Total: Rs. {item.totalAmount}</Text>
        <Text style={{ fontSize: 13, fontWeight: '600', color: item.status === 'Pending' ? colors.warning : colors.success }}>
          {item.status === 'Pending' ? '⏳ Pending' : '✅ Delivered'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  // ✅ Beautiful Empty State
  if (orders.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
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
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 10 }}>
            <Text style={{ fontSize: 24, color: '#FFF' }}>←</Text>
          </TouchableOpacity>
          <Text style={{ fontSize: 24, color: '#FFF', fontWeight: 'bold' }}>📋 Order History</Text>
          <Text style={{ fontSize: 14, color: '#FFF', marginTop: 5, opacity: 0.9 }}>Your past orders</Text>
        </View>
        
        {/* Empty Orders Design */}
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 }}>
          
          {/* Icon Card */}
          <View style={{ 
            backgroundColor: colors.surface,
            width: 140, 
            height: 140, 
            borderRadius: 70,
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 5,
            marginBottom: 30,
          }}>
            <Text style={{ fontSize: 70 }}>📭</Text>
          </View>
          
          {/* Message */}
          <Text style={{ 
            fontSize: 26, 
            fontWeight: 'bold', 
            color: colors.text,
            marginBottom: 12,
          }}>No Orders Yet!</Text>
          
          <Text style={{ 
            fontSize: 15, 
            color: colors.textSecondary,
            textAlign: 'center',
            marginBottom: 30,
            paddingHorizontal: 20,
            lineHeight: 22,
          }}>
            You haven't placed any orders yet. Start shopping to see your orders here!
          </Text>
          
          {/* Start Shopping Button */}
          <TouchableOpacity
            style={{
              backgroundColor: colors.primary,
              paddingHorizontal: 35,
              paddingVertical: 16,
              borderRadius: 35,
              flexDirection: 'row',
              alignItems: 'center',
              shadowColor: colors.primary,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 5,
            }}
            onPress={() => navigation.navigate('Home', { screen: 'ProductsTab' })}
          >
            <Text style={{ fontSize: 22, marginRight: 10 }}>🛍️</Text>
            <Text style={{ color: '#FFF', fontSize: 16, fontWeight: 'bold' }}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Orders List
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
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
      
        <Text style={{ fontSize: 24, color: '#FFF', fontWeight: 'bold' }}>📋 Order History</Text>
        <Text style={{ fontSize: 14, color: '#FFF', marginTop: 5, opacity: 0.9 }}>
          {orders.length} {orders.length === 1 ? 'order' : 'orders'} found
        </Text>
      </View>
      
      <FlatList
        data={orders}
        renderItem={renderOrder}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}