import { initializeApp } from 'firebase/app';
// @ts-ignore - getReactNativePersistence exists at runtime in React Native
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyCdKa5b2OMX9MTFBWSVmzmxEAFU17YnEfw",
  authDomain: "example-project-66f5c.firebaseapp.com",
  projectId: "example-project-66f5c",
  storageBucket: "example-project-66f5c.firebasestorage.app",
  messagingSenderId: "869778841612",
  appId: "1:869778841612:web:e5b60e4b279aa989cbce29"
};

export const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
