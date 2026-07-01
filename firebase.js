import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDfBcecbDOFVqodg-c-HwCK7DIj4snBAHY",
  authDomain: "zepto-clone-6b711.firebaseapp.com",
  projectId: "zepto-clone-6b711",
  storageBucket: "zepto-clone-6b711.firebasestorage.app",
  messagingSenderId: "869923222623",
  appId: "1:869923222623:web:4e162b03d310cda5bd17ea"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  onAuthStateChanged
};