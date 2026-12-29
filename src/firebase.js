
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCu4nQ97o7fBcfDVjyLJp3I2cUyeSwCPVI",
  authDomain: "vandana-vaishnav-wedding.firebaseapp.com",
  projectId: "vandana-vaishnav-wedding",
  storageBucket: "vandana-vaishnav-wedding.firebasestorage.app",
  messagingSenderId: "328055198829",
  appId: "1:328055198829:web:2a889890a4ba32ed339b64",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
