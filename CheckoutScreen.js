// frontend/screens/CheckoutScreen.js - KeyboardAvoidingView Added
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  Alert, Modal, StatusBar, ActivityIndicator, KeyboardAvoidingView, Platform
} from 'react-native';
import { Formik } from 'formik';
import { db } from '../config/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function CheckoutScreen({ navigation }) {
  const { colors } = useTheme();
  const { cartItems, cartTotal, clearCart, fetchCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);

  const generateInvoiceId = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000);
    return `INV-${year}${month}${day}-${hours}${minutes}${seconds}-${random}`;
  };

  const handlePlaceOrder = async (values) => {
    if (cartItems.length === 0) {
      Alert.alert('Error', 'Your cart is empty');
      return;
    }

    setLoading(true);
    
    try {
      const invoiceId = generateInvoiceId();
      const currentDateTime = new Date().toLocaleString('en-PK', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      
      const orderData = {
        invoiceId: invoiceId,
        userId: user?.uid,
        userName: user?.email?.split('@')[0],
        customerName: values.fullName,
        customerAddress: values.address,
        customerPhone: values.phone,
        items: cartItems.map(item => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          total: item.price * item.quantity
        })),
        totalAmount: cartTotal,
        status: 'Pending',
        createdAt: serverTimestamp(),
        date: new Date().toISOString(),
        formattedDate: currentDateTime
      };

      await addDoc(collection(db, 'orders'), orderData);
      
      setInvoiceData({
        ...orderData,
        createdAt: currentDateTime
      });
      
      setModalVisible(true);

    } catch (error) {
      console.error('Error placing order:', error);
      Alert.alert('Error', 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const closeModalAndNavigate = () => {
    clearCart();
    fetchCart();
    setModalVisible(false);
    setInvoiceData(null);
    navigation.navigate('Home');
  };

  if (cartItems.length === 0 && !modalVisible) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <StatusBar backgroundColor={colors.primary} />
        <View style={{ 
          backgroundColor: colors.primary, 
          paddingTop: 55, 
          paddingBottom: 20, 
          paddingHorizontal: 20,
          borderBottomLeftRadius: 25,
          borderBottomRightRadius: 25,
        }}>
          <Text style={{ fontSize: 24, color: '#FFF', fontWeight: 'bold' }}>📋 Checkout</Text>
          <Text style={{ fontSize: 14, color: '#FFF', marginTop: 5, opacity: 0.9 }}>Complete your order</Text>
        </View>
        
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 }}>
          <View style={{ 
            backgroundColor: colors.surface,
            width: 120, 
            height: 120, 
            borderRadius: 60,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 25,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 5,
          }}>
            <Text style={{ fontSize: 55 }}>🛒</Text>
          </View>
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: colors.text, marginBottom: 10 }}>Cart is Empty!</Text>
          <Text style={{ fontSize: 15, color: colors.textSecondary, textAlign: 'center', marginBottom: 30 }}>
            Please add some items to your cart before checkout.
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: colors.primary,
              paddingHorizontal: 35,
              paddingVertical: 14,
              borderRadius: 30,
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
            <Text style={{ fontSize: 20, marginRight: 8 }}>🛍️</Text>
            <Text style={{ color: '#FFF', fontSize: 16, fontWeight: 'bold' }}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
    >
      <StatusBar backgroundColor={colors.primary} />
      
      <View style={{ 
        backgroundColor: colors.primary, 
        paddingTop: 55, 
        paddingBottom: 20, 
        paddingHorizontal: 20,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
      }}>
        <Text style={{ fontSize: 24, color: '#FFF', fontWeight: 'bold' }}>📋 Checkout</Text>
        <Text style={{ fontSize: 14, color: '#FFF', marginTop: 5, opacity: 0.9 }}>Complete your order</Text>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        
        <View style={{ 
          backgroundColor: colors.surface, 
          borderRadius: 20, 
          padding: 18, 
          marginBottom: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 4,
          elevation: 3,
        }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.text, marginBottom: 15 }}>🛍️ Order Summary</Text>
          {cartItems.map((item, index) => (
            <View key={index} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
              <Text style={{ fontSize: 14, color: colors.text }}>{item.name} x {item.quantity}</Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: colors.primary }}>Rs. {item.price * item.quantity}</Text>
            </View>
          ))}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 15, paddingTop: 15, borderTopWidth: 1, borderTopColor: colors.border }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.text }}>Total</Text>
            <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.primary }}>Rs. {cartTotal}</Text>
          </View>
        </View>

        <Formik
          initialValues={{
            fullName: user?.email?.split('@')[0] || '',
            address: '',
            phone: '',
            email: user?.email || ''
          }}
          validate={(values) => {
            const errors = {};
            if (!values.fullName) errors.fullName = 'Full name is required';
            if (!values.address) errors.address = 'Address is required';
            if (!values.phone) errors.phone = 'Phone number is required';
            else if (values.phone.length < 10) errors.phone = 'Invalid phone number';
            return errors;
          }}
          onSubmit={handlePlaceOrder}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
            <View style={{ 
              backgroundColor: colors.surface, 
              borderRadius: 20, 
              padding: 18,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 4,
              elevation: 3,
            }}>
              <Text style={{ fontSize: 18, fontWeight: 'bold', color: colors.text, marginBottom: 15 }}>📝 Delivery Details</Text>
              
              <View style={{ marginBottom: 12 }}>
                <TextInput
                  style={{
                    backgroundColor: colors.background,
                    borderWidth: 1,
                    borderColor: colors.border,
                    borderRadius: 12,
                    padding: 14,
                    fontSize: 15,
                    color: colors.text,
                  }}
                  placeholder="Full Name"
                  placeholderTextColor={colors.gray}
                  value={values.fullName}
                  onChangeText={handleChange('fullName')}
                  onBlur={handleBlur('fullName')}
                />
                {errors.fullName && touched.fullName && (
                  <Text style={{ color: colors.danger, fontSize: 11, marginTop: 4, marginLeft: 8 }}>{errors.fullName}</Text>
                )}
              </View>

              <View style={{ marginBottom: 12 }}>
                <TextInput
                  style={{
                    backgroundColor: colors.background,
                    borderWidth: 1,
                    borderColor: colors.border,
                    borderRadius: 12,
                    padding: 14,
                    fontSize: 15,
                    color: colors.text,
                  }}
                  placeholder="Delivery Address"
                  placeholderTextColor={colors.gray}
                  value={values.address}
                  onChangeText={handleChange('address')}
                  onBlur={handleBlur('address')}
                  multiline
                />
                {errors.address && touched.address && (
                  <Text style={{ color: colors.danger, fontSize: 11, marginTop: 4, marginLeft: 8 }}>{errors.address}</Text>
                )}
              </View>

              {/* ✅ Phone Field with better visibility */}
              <View style={{ marginBottom: 12 }}>
                <TextInput
                  style={{
                    backgroundColor: colors.background,
                    borderWidth: 1,
                    borderColor: colors.border,
                    borderRadius: 12,
                    padding: 14,
                    fontSize: 15,
                    color: colors.text,
                  }}
                  placeholder="Phone Number"
                  placeholderTextColor={colors.gray}
                  value={values.phone}
                  onChangeText={handleChange('phone')}
                  onBlur={handleBlur('phone')}
                  keyboardType="phone-pad"
                />
                {errors.phone && touched.phone && (
                  <Text style={{ color: colors.danger, fontSize: 11, marginTop: 4, marginLeft: 8 }}>{errors.phone}</Text>
                )}
              </View>

              <View style={{ marginBottom: 15 }}>
                <TextInput
                  style={{
                    backgroundColor: colors.background,
                    borderWidth: 1,
                    borderColor: colors.border,
                    borderRadius: 12,
                    padding: 14,
                    fontSize: 15,
                    color: colors.text,
                  }}
                  placeholder="Email"
                  placeholderTextColor={colors.gray}
                  value={values.email}
                  editable={false}
                />
              </View>

              <TouchableOpacity
                style={{
                  backgroundColor: colors.success,
                  paddingVertical: 16,
                  borderRadius: 30,
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  marginTop: 8,
                  shadowColor: colors.success,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 4,
                }}
                onPress={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator size="small" color="#FFF" />
                ) : (
                  <>
                    <Text style={{ fontSize: 20, marginRight: 10 }}>✅</Text>
                    <Text style={{ color: '#FFF', fontSize: 17, fontWeight: 'bold' }}>Place Order</Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          )}
        </Formik>
      </ScrollView>

      {/* Success Modal with Invoice */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {}}
      >
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <View style={{ 
            backgroundColor: colors.surface, 
            borderRadius: 25, 
            padding: 22, 
            width: '90%', 
            maxHeight: '85%',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 12,
            elevation: 8,
          }}>
            
            <View style={{ alignItems: 'center', marginBottom: 15 }}>
              <View style={{
                backgroundColor: colors.success + '20',
                width: 70,
                height: 70,
                borderRadius: 35,
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 10,
              }}>
                <Text style={{ fontSize: 40 }}>✅</Text>
              </View>
              <Text style={{ fontSize: 22, fontWeight: 'bold', color: colors.success, marginTop: 5 }}>
                Order Placed Successfully!
              </Text>
              <Text style={{ fontSize: 13, color: colors.textSecondary, marginTop: 4, textAlign: 'center' }}>
                Thank you for shopping with us
              </Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {invoiceData && (
                <View style={{ 
                  borderWidth: 1.5, 
                  borderColor: colors.primary, 
                  borderRadius: 16, 
                  padding: 15,
                  backgroundColor: colors.background,
                }}>
                  <Text style={{ fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 12, color: colors.primary }}>
                    🧾 PAYMENT INVOICE
                  </Text>
                  
                  <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 8 }} />
                  
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Text style={{ fontSize: 13, color: colors.textSecondary }}>Invoice No:</Text>
                    <Text style={{ fontSize: 13, fontWeight: 'bold', color: colors.primary }}>{invoiceData.invoiceId}</Text>
                  </View>
                  
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Text style={{ fontSize: 13, color: colors.textSecondary }}>Date & Time:</Text>
                    <Text style={{ fontSize: 13, color: colors.text }}>{invoiceData.createdAt}</Text>
                  </View>
                  
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Text style={{ fontSize: 13, color: colors.textSecondary }}>Customer Name:</Text>
                    <Text style={{ fontSize: 13, color: colors.text }}>{invoiceData.customerName}</Text>
                  </View>
                  
                  <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 8 }} />
                  
                  <Text style={{ fontWeight: 'bold', marginBottom: 8, color: colors.text, fontSize: 14 }}>Order Items:</Text>
                  {invoiceData.items?.map((item, idx) => (
                    <View key={idx} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                      <Text style={{ fontSize: 12, color: colors.text }}>{item.name}  x  {item.quantity}</Text>
                      <Text style={{ fontSize: 12, fontWeight: '500', color: colors.primary }}>Rs. {item.total}</Text>
                    </View>
                  ))}
                  
                  <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 8 }} />
                  
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors.text }}>Grand Total:</Text>
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors.primary }}>Rs. {invoiceData.totalAmount}</Text>
                  </View>
                  
                  <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 8 }} />
                  
                  <View style={{ marginTop: 5 }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 12, color: colors.text }}>📍 Delivery Address:</Text>
                    <Text style={{ fontSize: 12, color: colors.textSecondary, marginTop: 2 }}>{invoiceData.customerAddress}</Text>
                  </View>
                  
                  <View style={{ marginTop: 8 }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 12, color: colors.text }}>📞 Contact:</Text>
                    <Text style={{ fontSize: 12, color: colors.textSecondary }}>{invoiceData.customerPhone}</Text>
                  </View>
                  
                  <View style={{ marginTop: 8 }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 12, color: colors.text }}>📊 Order Status:</Text>
                    <Text style={{ fontSize: 12, color: colors.success }}>{invoiceData.status}</Text>
                  </View>
                  
                  <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 8 }} />
                  
                  <Text style={{ fontSize: 10, color: colors.textSecondary, textAlign: 'center', marginTop: 5 }}>
                    Thank you for shopping at Smart Shop!
                  </Text>
                </View>
              )}
            </ScrollView>
            
            <TouchableOpacity
              style={{
                backgroundColor: colors.primary,
                paddingVertical: 14,
                borderRadius: 30,
                alignItems: 'center',
                marginTop: 18,
                shadowColor: colors.primary,
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.25,
                shadowRadius: 6,
                elevation: 4,
              }}
              onPress={closeModalAndNavigate}
            >
              <Text style={{ color: '#FFF', fontSize: 16, fontWeight: 'bold' }}>Continue Shopping</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}