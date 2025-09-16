// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHExWa9v-_mabGQ04ADivInxzCmB7muEc",
  authDomain: "mobile-app---fori.firebaseapp.com",
  projectId: "mobile-app---fori",
  storageBucket: "mobile-app---fori.firebasestorage.app",
  messagingSenderId: "250256624817",
  appId: "1:250256624817:web:ebb1a4b3959a5c98df2690"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
