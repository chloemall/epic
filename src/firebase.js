import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getFunctions } from 'firebase/functions'; // <-- add thi

const firebaseConfig = {
  apiKey: "AIzaSyAPD2N0thjzFOEckI1l7MA2JVB6KxB9ZBw",
  authDomain: "onward-aeca1.firebaseapp.com",
  projectId: "onward-aeca1",
  storageBucket: "onward-aeca1.firebasestorage.app",
  messagingSenderId: "154715503081",
  appId: "1:154715503081:web:059f51fdfa2a925b3d7378",
  measurementId: "G-0KBQX8T8BJ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const functions = getFunctions(app);                 // Initialize functions

export { auth, db, storage, functions };