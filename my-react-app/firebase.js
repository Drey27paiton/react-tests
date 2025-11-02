import { initializeApp } from 'firebase/app';
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDNUbka-J_zFO9g_qewGQj4bliwBat_t9Q",
  authDomain: "proyecto-react-50012.firebaseapp.com",
  projectId: "proyecto-react-50012",
  storageBucket: "proyecto-react-50012.firebasestorage.app",
  messagingSenderId: "382038811713",
  appId: "1:382038811713:web:10af239d34459421ea12c0",
  measurementId: "G-FGCB23BEXG"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export {db}