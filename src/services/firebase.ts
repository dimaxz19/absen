// src/services/firebase.ts

import { initializeApp } from "firebase/app";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCVdc5O-P1vCwDJKzak75K5gSlwLNtFEx4",
  authDomain: "absen-689e9.firebaseapp.com",
  projectId: "absen-689e9",
  storageBucket: "absen-689e9.firebasestorage.app",
  messagingSenderId: "1077308998590",
  appId: "1:1077308998590:android:48019230a19d430adaefef",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);

export default app;