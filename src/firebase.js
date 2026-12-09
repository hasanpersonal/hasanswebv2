import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore/lite';

// Firebase's browser config is public by design. Restrict this key in the
// Firebase console and protect writes with Firestore Security Rules.
const firebaseConfig = {
  apiKey: 'AIzaSyApS9a6cxv7O0LMARD7IKOr-WEQAtlq9fI',
  authDomain: 'mydata-81da6.firebaseapp.com',
  projectId: 'mydata-81da6',
  storageBucket: 'mydata-81da6.firebasestorage.app',
  messagingSenderId: '577099961634',
  appId: '1:577099961634:web:e7540f6d3e2d4f8c46417b',
  measurementId: 'G-TG577X5M4G',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
