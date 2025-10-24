// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import {getFirestore, } from "firebase/firestore";
import {getAuth, createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDLiQWk5NE0ELjcqGChzHZTD3OSH0E4kCI",
  authDomain: "project-toxic-d778c.firebaseapp.com",
  projectId: "project-toxic-d778c",
  storageBucket: "project-toxic-d778c.firebasestorage.app",
  messagingSenderId: "819214851689",
  appId: "1:819214851689:web:20a218c41f14a38ffc8cf8",
  measurementId: "G-FWZPB4BR7D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth (app);

const signup = (email, password) =>{
    return createUserWithEmailAndPassword(auth, email, password);
};

const login = (email, password) =>{
    return signInWithEmailAndPassword(auth, email, password);
};
const logout = () => {
    return signOut(auth);
};

export {db,auth,signup, login,logout };
//collection, addDoc,  serverTimestamp