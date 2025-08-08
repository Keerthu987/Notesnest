// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDb9iMBkwbLcmc-M5vQkhD1XpJD0r3lJeE",
  authDomain: "notenest-8ce4b.firebaseapp.com",
  projectId: "notenest-8ce4b",
  storageBucket: "notenest-8ce4b.firebasestorage.app",
  messagingSenderId: "958752923008",
  appId: "1:958752923008:web:a7ef143e64f0c3cad27565"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db=getFirestore(app)

export {db}