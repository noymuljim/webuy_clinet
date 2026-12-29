import { createUserWithEmailAndPassword, GoogleAuthProvider, isSignInWithEmailLink, onAuthStateChanged, sendSignInLinkToEmail, signInWithEmailAndPassword, signInWithEmailLink, signInWithPopup, signOut, updatePassword, updateProfile } from "firebase/auth";
import { AuthContext } from "./AuthContext";
import { auth } from "../firebase/firebase.init";
import { useEffect, useState } from "react";

const AuthProvider = ({ children }) => {
    const provider = new GoogleAuthProvider();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const SignInGoogle = () => {
        setLoading(true)
        return signInWithPopup(auth, provider);
    };

    const registerUser = (email, password) => {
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
    //

        const sendRegisterLink = (email) => sendSignInLinkToEmail(auth, email, {
        url: `${window.location.origin}/finish-signup`,
        handleCodeInApp: true,
    });
    const isEmailLink = () => isSignInWithEmailLink(auth, window.location.href);
    const completeEmailLink = (email) => signInWithEmailLink(auth, email, window.location.href);
    const setUserPassword = (password) => updatePassword(auth.currentUser, password);
    const authInfo = {
        registerUser, SignInGoogle,LogOut,signInUser,user, loading,updateUserProfile,
        sendRegisterLink, isEmailLink, completeEmailLink, setUserPassword,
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





    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;