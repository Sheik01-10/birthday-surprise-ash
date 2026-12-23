
import { initializeApp } from "firebase/app";
import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCyJNR7wLXF8hQ6R7ZmDFMAcq0ccMksEU",
    authDomain: "haseenabirthdaysurprise.firebaseapp.com",
    projectId: "haseenabirthdaysurprise",
    storageBucket: "haseenabirthdaysurprise.firebasestorage.app",
    messagingSenderId: "209298909008",
    appId: "1:209298909008:web:e63b0f34485f060855ee55"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

export const ADMIN_UID = "JCkBR5sxN5T0t7tZMOdtGlsJlvh1";

// Save each submitted answer to Firestore
window.saveBirthdayResponse = async function (type, answer, details = "") {
    try {
        await addDoc(collection(db, "responses"), {
            type,
            answer,
            details,
            createdAt: serverTimestamp()
        });

        return true;
    } catch (error) {
        console.error("Firebase save error:", error);
        throw error;
    }
};
