import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD_GF0JEbFpwk104cSDZYmDvUTc4CI3KZQ",
  authDomain: "maakhana-website.firebaseapp.com",
  databaseURL: "https://maakhana-website-default-rtdb.firebaseio.com",
  projectId: "maakhana-website",
  storageBucket: "maakhana-website.appspot.com",
  messagingSenderId: "980725306670",
  appId: "1:980725306670:web:414b4dd9a643d6f82416bf",
  measurementId: "G-7WPS87F31L"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);
export const rtdb = getDatabase(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export { app };
