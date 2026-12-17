import {  createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { AuthContext } from "./AuthContext";
import { auth } from "../../firebase/firebaseinit";
import { useEffect, useState } from "react";

const AuthProvider = ({ children }) => {
const provider = new GoogleAuthProvider();

   const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
   
    const Google = () => {
    return signInWithPopup(auth, provider);
};
     const registerUser=(email, password)=>{
         setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const LogOut = () => {
         setLoading(true)
        return signOut(auth);
    }
       const signInUser = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const updateUserProfile=(profile)=>{
        return updateProfile(auth.currentUser,profile)
    }
    
      useEffect(() => {
        const unSuscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);

            setLoading(false);
        })
        return () => {
            unSuscribe();
        }
    }, [])
    const authInfo = {
 Google, LogOut,registerUser,user, loading,signInUser,updateUserProfile
    }
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};
export default AuthProvider;
