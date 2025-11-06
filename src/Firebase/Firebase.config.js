// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCzwfWcM3WXMY247lVtij5yiOZexk-ltVg",
  authDomain: "doctor-portal-91a52.firebaseapp.com",
  projectId: "doctor-portal-91a52",
  storageBucket: "doctor-portal-91a52.firebasestorage.app",
  messagingSenderId: "264020156538",
  appId: "1:264020156538:web:01f5d08627cce897c39bc3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;