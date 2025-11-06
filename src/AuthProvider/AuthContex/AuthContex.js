import React, { createContext, useEffect, useState } from 'react';
import app from '../../Firebase/Firebase.config';
import {GithubAuthProvider, GoogleAuthProvider, createUserWithEmailAndPassword, getAuth, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut} from 'firebase/auth';
export const AuthProviderContex = createContext();
const auth = getAuth(app)
const AuthContex = ({children}) => { 
    const [user,setUser] = useState();
    const [loading,setLoading] = useState(true);
    const googleProvider = new GoogleAuthProvider();
    const githubProvider = new GithubAuthProvider();
    const creatUser = (email,password) => {
        return createUserWithEmailAndPassword(auth,email,password);
        setLoading(true);
    }
    const signInEmail = (email,password) => {
        return signInWithEmailAndPassword(auth,email,password);
        setLoading(true);
    }
    const logOut = () => {
        return signOut(auth);
    }
    const googleSignIn = () => {
        return signInWithPopup(auth,googleProvider)
    }
    const gitHubSignIn = () => {
        return signInWithPopup(auth,githubProvider)
    }
    useEffect(() => {
        const unSubcribe = onAuthStateChanged(auth,currentUser => {
            setUser(currentUser);
            setLoading(false);
        });
            return unSubcribe;
    },[])
    const AuthInfo = {
        user,
        loading,
        creatUser,
        signInEmail,
        logOut,
        googleSignIn,
        gitHubSignIn

    }
    return (
        <AuthProviderContex.Provider value={AuthInfo}>
            {children}
        </AuthProviderContex.Provider>
    );
};

export default AuthContex;