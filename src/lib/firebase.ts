import { initializeApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';

let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

// TODO: Replace with your Firebase config from Firebase Console
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

let app: any = null;

export function initializeFirebase() {
  if (typeof window !== 'undefined' && !app) {
    // Only initialize in client-side
    if (!firebaseConfig.apiKey) {
      console.warn('Firebase config not found. Please set environment variables.');
      return;
    }

    try {
      app = initializeApp(firebaseConfig);
      auth = getAuth(app);
      db = getFirestore(app);
      storage = getStorage(app);
    } catch (error) {
      console.error('Firebase initialization error:', error);
    }
  }
}

export function getAuthInstance(): Auth | null {
  if (!auth) {
    initializeFirebase();
  }
  return auth;
}

export function getFirestoreInstance(): Firestore | null {
  if (!db) {
    initializeFirebase();
  }
  return db;
}

export function getStorageInstance(): FirebaseStorage | null {
  if (!storage) {
    initializeFirebase();
  }
  return storage;
}

export { auth, db, storage, app };

