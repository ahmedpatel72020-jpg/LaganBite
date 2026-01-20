import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD4hkkPCxPgdtofTMBoNgs9MtUNlW-XPrU",
  authDomain: "laganbite-c5199.firebaseapp.com",
  projectId: "laganbite-c5199",
  storageBucket: "laganbite-c5199.appspot.com",
  messagingSenderId: "710850824154",
  appId: "1:710850824154:web:2c9aa5a6fe0c3572a5a2e3",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
