// frontend/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '../config/firebase';
import { onAuthStateChanged } from 'firebase/auth';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  // ❌ YEH LINE HATANA HAI - ERROR YAHI THA
  // const { colors } = useTheme();  
  // const [isLogin, setIsLogin] = useState(true); // Yeh bhi yahan nahi hona chahiye
  
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const role = firebaseUser.email === 'admin@gmail.com' ? 'admin' : 'user';
        const userData = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          role: role
        };
        setUser(userData);
        setIsAdmin(role === 'admin');
        await AsyncStorage.setItem('user', JSON.stringify(userData));
      } else {
        setUser(null);
        setIsAdmin(false);
        await AsyncStorage.removeItem('user');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};