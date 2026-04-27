import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your Firebase project configuration
const firebaseConfig = {
apiKey: "AIzaSyArR6VKtaoFtJy37SimzF7I6thp_Ya0y9w",
  authDomain: "course-tracker-bbf39.firebaseapp.com",
  projectId: "course-tracker-bbf39",
  storageBucket: "course-tracker-bbf39.firebasestorage.app",
  messagingSenderId: "957881881265",
  appId: "1:957881881265:web:d042357ed5404713974890"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
