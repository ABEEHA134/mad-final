// frontend/context/CartContext.js - Complete Fixed Code
import React, { createContext, useState, useContext, useEffect } from 'react';
import { Alert } from 'react-native';  // ✅ YEH LINE ADD KARO
import { db, auth } from '../config/firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, where } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartLoading, setCartLoading] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);

  const fetchCart = async () => {
    const user = auth.currentUser;
    if (!user) return;

    setCartLoading(true);
    try {
      const q = query(collection(db, 'cart'), where('userId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      setCartItems(items);
      
      const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const count = items.reduce((sum, item) => sum + item.quantity, 0);
      setCartTotal(total);
      setCartCount(count);
      
      await AsyncStorage.setItem('cart', JSON.stringify(items));
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
    setCartLoading(false);
  };

  const addToCart = async (product) => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      const existingItem = cartItems.find(item => item.productId === product.id);
      
      if (existingItem) {
        const cartRef = doc(db, 'cart', existingItem.id);
        await updateDoc(cartRef, {
          quantity: existingItem.quantity + 1
        });
      } else {
        await addDoc(collection(db, 'cart'), {
          productId: product.id,
          userId: user.uid,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1
        });
      }
      await fetchCart();
      Alert.alert('Success', 'Added to cart!');  // ✅ Ab kaam karega
    } catch (error) {
      console.error('Error adding to cart:', error);
      Alert.alert('Error', 'Failed to add to cart');  // ✅ Ab kaam karega
    }
  };

  const updateQuantity = async (cartItem, newQuantity) => {
    if (newQuantity <= 0) {
      await removeFromCart(cartItem);
      return;
    }

    try {
      const cartRef = doc(db, 'cart', cartItem.id);
      await updateDoc(cartRef, { quantity: newQuantity });
      await fetchCart();
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const removeFromCart = async (cartItem) => {
    try {
      await deleteDoc(doc(db, 'cart', cartItem.id));
      await fetchCart();
      Alert.alert('Removed', 'Item removed from cart');  // ✅ Ab kaam karega
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const clearCart = async () => {
    for (const item of cartItems) {
      await deleteDoc(doc(db, 'cart', item.id));
    }
    await fetchCart();
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider value={{
      cartItems,
      cartLoading,
      cartCount,
      cartTotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      fetchCart
    }}>
      {children}
    </CartContext.Provider>
  );
};