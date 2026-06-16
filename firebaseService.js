import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from 'firebase/analytics';
import firebase from 'firebase/compat/app';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC7eZzKMdjeZPEn4RyypHThoFG1oLkWAi4",
  authDomain: "deliviryhub.firebaseapp.com",
  projectId: "deliviryhub",
  storageBucket: "deliviryhub.firebasestorage.app",
  messagingSenderId: "427855275217",
  appId: "1:427855275217:web:ef64b415f78c2610e151f0",
  measurementId: "G-C71JDE0VWP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Initialize Analytics (optional)
try {
  const analytics = getAnalytics(app);
  export { analytics };
} catch (error) {
  console.log('Analytics not available');
}

export { app };
