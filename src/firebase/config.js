// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore/lite";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDI345wmLRzGiUQyXLci5ZMhjECt40QCJQ",
  authDomain: "react-curso-b51ed.firebaseapp.com",
  projectId: "react-curso-b51ed",
  storageBucket: "react-curso-b51ed.firebasestorage.app",
  messagingSenderId: "51003121886",
  appId: "1:51003121886:web:62bfb073d16b9847bae24f"
};

// Initialize Firebase
export const FirebaseApp = initializeApp(firebaseConfig);
export const FirebaseAuth = getAuth( FirebaseApp );
export const FirebaseDB = getFirestore( FirebaseApp );