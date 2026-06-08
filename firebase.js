import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';


const firebaseConfig = {
  apiKey: "AIzaSyBOCn-9SE7U4Vo3o7l9ZQgqy-h7DELgcIw",
  authDomain: "smartshoppingapp-b2f08.firebaseapp.com",
  projectId: "smartshoppingapp-b2f08",
  storageBucket: "smartshoppingapp-b2f08.firebasestorage.app",
  messagingSenderId: "306174562484",
  appId: "1:306174562484:web:8fbdb8cd992248e1b987e1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with persistence (fixes the warning)
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };