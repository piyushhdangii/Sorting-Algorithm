import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyA6iX-iCAIvLUibyJF1VS0xlD1yW1VsTdA",
  authDomain: "sorting-visualizer-b1258.firebaseapp.com",
  projectId: "sorting-visualizer-b1258",
  storageBucket: "sorting-visualizer-b1258.firebasestorage.app",
  messagingSenderId: "935921826125",
  appId: "1:935921826125:web:cbdd685340880447f71f04",
  measurementId: "G-BPKSPLNMFX"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export default app;
