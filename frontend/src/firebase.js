// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC-_3uJOSo3PRy4lkSXdhLDpvyKysMGYwk",
  authDomain: "vitalis-health-21.firebaseapp.com",
  projectId: "vitalis-health-21",
  storageBucket: "vitalis-health-21.firebasestorage.app",
  messagingSenderId: "248272569224",
  appId: "1:248272569224:web:11d80c62e256e8766bb03d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
