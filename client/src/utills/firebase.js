import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"
const firebaseConfig = {
    apiKey: import.meta.env.VITE_API_KEY,
    authDomain: "examnotes-3cd57.firebaseapp.com",
    projectId: "examnotes-3cd57",
    storageBucket: "examnotes-3cd57.firebasestorage.app",
    messagingSenderId: "788416807603",
    appId: "1:788416807603:web:387d2b8338f4b4252da6c6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider=new GoogleAuthProvider()

export {auth ,provider}