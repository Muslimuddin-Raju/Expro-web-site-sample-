import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCiN-JBtsB3n42INaERqngdZdA_YM3GQl4",
  authDomain: "avid-caldron-rnn32.firebaseapp.com",
  projectId: "avid-caldron-rnn32",
  storageBucket: "avid-caldron-rnn32.firebasestorage.app",
  messagingSenderId: "142261745988",
  appId: "1:142261745988:web:3533aaaa4b69352e1fff11"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Use the dynamically provisioned database id
export const db = getFirestore(app, "ai-studio-exproecommerce-63538459-2a72-4c63-a0cf-82bedbae9dc3");

export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Error signing in with Google", error);
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out", error);
    throw error;
  }
};
