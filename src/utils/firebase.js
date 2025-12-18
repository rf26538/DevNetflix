// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA9Ck3N4XRCnRBJ6OVAz9nkaNmJoKTkKK4",
  authDomain: "netflixgpt-b3931.firebaseapp.com",
  projectId: "netflixgpt-b3931",
  storageBucket: "netflixgpt-b3931.firebasestorage.app",
  messagingSenderId: "256198724568",
  appId: "1:256198724568:web:0333015e4eacd3f95b40ad",
  measurementId: "G-QF7D71XHB5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();