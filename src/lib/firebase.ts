import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';
import config from '../../firebase-applet-config.json';

console.log('Firebase Config:', config);
console.log('Database ID:', config.firestoreDatabaseId);

const app = initializeApp(config);
export const auth = getAuth(app);
export const db = getFirestore(app, config.firestoreDatabaseId);
export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Check if user exists in Firestore
    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    const isAdmin = user.email === 'bitgert007@gmail.com';
    
    if (!userSnap.exists()) {
      // Create new user profile
      await setDoc(userRef, {
        email: user.email,
        role: isAdmin ? 'admin' : 'user'
      });
    } else if (isAdmin && userSnap.data()?.role !== 'admin') {
      await setDoc(userRef, { role: 'admin' }, { merge: true });
    }
  } catch (error: any) {
    console.error("Error signing in with Google", error);
    if (error?.message?.includes('offline')) {
      alert("Unable to connect to the database. It may still be provisioning on Google's servers. Please wait a minute and try again.");
    } else {
      alert("Error signing in: " + (error?.message || "Unknown error"));
    }
  }
};

export const logout = () => signOut(auth);
