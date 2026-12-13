import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyC0o1G6uZ_FRkfQFrwa7z-P5aM3VJWHLdg",
  authDomain: "greflix-39641.firebaseapp.com",
  databaseURL: "https://greflix-39641-default-rtdb.firebaseio.com",
  projectId: "greflix-39641",
  storageBucket: "greflix-39641.firebasestorage.app",
  messagingSenderId: "240315569851",
  appId: "1:240315569851:web:8c5b98f8fbfdb3ea9f3b9e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);
export default app;
