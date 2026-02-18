import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyAXREOLuA41s4DRorpb4yDMlG200UUCpV0",
  authDomain: "comply-ai-77fe9.firebaseapp.com",
  projectId: "comply-ai-77fe9",
  storageBucket: "comply-ai-77fe9.firebasestorage.app",
  messagingSenderId: "127390501342",
  appId: "1:127390501342:web:872c24df749d475be0754f",
  measurementId: "G-J57XK5SXP3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
