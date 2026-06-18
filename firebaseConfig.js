import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth/react-native";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyDeEA1SWEfQUixvRnXmrtkI6_Q2QsfsG9Y",
  authDomain: "chat-app-345f7.firebaseapp.com",
  projectId: "chat-app-345f7",
  storageBucket: "chat-app-345f7.firebasestorage.app",
  messagingSenderId: "602656565366",
  appId: "1:602656565366:web:932368c40f847c7ab65757",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);

export default app;