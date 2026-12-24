import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: "moses-obadeyi-portfolio",
  appId: "1:303894241954:web:998acc5ea2062ad2acadfb",
  storageBucket: "moses-obadeyi-portfolio.firebasestorage.app",
  apiKey: "AIzaSyD2dU_CZgRQiZKAGLq1UMvIqDNnsZdYUZk",
  authDomain: "moses-obadeyi-portfolio.firebaseapp.com",
  messagingSenderId: "303894241954",
  projectNumber: "303894241954"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

export default app;
