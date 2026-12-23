import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyBSzhLmbI6tVnUR9215IfHqGhNaF2vKGd4",
  authDomain: "rps-battle-royale-39eae.firebaseapp.com",
  projectId: "rps-battle-royale-39eae",
  storageBucket: "rps-battle-royale-39eae.firebasestorage.app",
  messagingSenderId: "580710311071",
  appId: "1:580710311071:web:272b6ceabf96ae3d86eeaa"
};
const app=initializeApp(firebaseConfig);
export const auth=getAuth(app);
export const db=getFirestore(app);