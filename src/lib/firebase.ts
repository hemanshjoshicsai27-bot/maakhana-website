import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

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

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
export const storage = getStorage(app);
