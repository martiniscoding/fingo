// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey:"AIzaSyCILohzouNPIkmsA9du5Sng1uTgVKKyro8",
  authDomain: "fingo-4c259.firebaseapp.com",
  projectId: "fingo-4c259",
  storageBucket: "fingo-4c259.firebasestorage.app",
  messagingSenderId: "140199715861",
  appId: "1:140199715861:web:8cd7be5bfed9f895701a1c",
  measurementId: "G-4YRBD8KT56"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)