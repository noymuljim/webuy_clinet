import {  createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { AuthContext } from "./AuthContext";
import { auth } from "../../firebase/firebaseinit";

const AuthProvider = ({ children }) => {
const provider = new GoogleAuthProvider();


    const Google=(auth)=>{
        signInWithPopup(auth,provider)
    }
     const registerUser=(email, password)=>{
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const LogOut = () => {
        return signOut(auth);
    }
    const authInfo = {
 Google, LogOut,registerUser
    }
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};
export default AuthProvider;
