// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD-3nmaGoV6DHVO2XftSgOQL1LoidXzBH0",
  authDomain: "realestate-crm-2202c.firebaseapp.com",
  projectId: "realestate-crm-2202c",
  storageBucket: "realestate-crm-2202c.firebasestorage.app",
  messagingSenderId: "924665545892",
  appId: "1:924665545892:web:b50019b4ffa739c8dc5231",
  measurementId: "G-SX0MXKFHGH"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "default");
export const auth = getAuth(app);