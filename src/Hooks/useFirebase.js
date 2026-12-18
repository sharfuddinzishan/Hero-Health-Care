import { useEffect, useState } from 'react';
import initialization from './../firebase/firebaseInitialize';
import {
    getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, updateProfile,
    signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendEmailVerification
} from "firebase/auth";

const firebaseApp = initialization();

// Admin email list
export const adminEmails = ['sharfuddin.ahamed91@gmail.com', 'sharfuddin.zishan@gmail.com', 'admin@herohealthcare.com'];
// Demo account for easy test login
const demoUsers = [
    { email: 'admin@herohealthcare.com', password: '123456', displayName: 'Demo Admin' },
    { email: 'user@herohealthcare.com', password: '123456', displayName: 'Demo User' }
];
const useFirebase = () => {
    const [user, setUser] = useState({});
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState();
    const auth = firebaseApp ? getAuth() : null;
    const googleProvider = new GoogleAuthProvider();

    const signInGoogle = () => {
        if (!auth) { setError('Firebase is not set up yet.'); return Promise.reject(new Error('Firebase is not set up yet.')); }
        return signInWithPopup(auth, googleProvider)
            // .then(response => {
            //     setUser(response.user);
            //     setError('');
            // })
            // .catch(error => setError(error.message))
            .finally(() => { setLoading(false) });
    }
    const createUser = (email, pass, uname) => {
        if (!auth) { setError('Firebase is not set up yet.'); return Promise.reject(new Error('Firebase is not set up yet.')); }
        return createUserWithEmailAndPassword(auth, email, pass)
            .finally(() => {
                setLoading(false);
                sendVerification();
            });
    }
    const setUserFullName = (username) => {
        setLoading(true);
        updateProfile(auth?.currentUser, {
            displayName: username
        }).then(() => {
            setLoading(false);
        }).catch((error) => {
        });
    }
    const signInEmailPass = (email, pass) => {
        if (!auth) { setError('Firebase is not set up yet.'); return Promise.reject(new Error('Firebase is not set up yet.')); }
        return signInWithEmailAndPassword(auth, email, pass)
            .finally(() => {
                setLoading(false);
            });
    }
    // Demo login without Firebase
    const signInDemo = (email, pass) => {
        const demoUser = demoUsers.find(demo => demo.email === email && demo.password === pass);
        if (!demoUser) {
            setError('Demo email or password is not correct.');
            return Promise.reject(new Error('Demo email or password is not correct.'));
        }
        const demo = { email: demoUser.email, displayName: demoUser.displayName };
        localStorage.setItem('hhcDemoUser', JSON.stringify(demo));
        setUser(demo);
        setError('');
        setLoading(false);
        return Promise.resolve(demo);
    }
    const isAdmin = adminEmails.includes(user?.email);
    const logOut = () => {
        localStorage.removeItem('hhcDemoUser');
        if (!auth) { setUser({}); return; }
        setLoading(true);
        signOut(auth)
            .then(() => setUser({}))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }
    const sendVerification = () => auth?.currentUser && sendEmailVerification(auth.currentUser);

    useEffect(() => {
        // Demo user thakle age seta load hobe
        const demo = localStorage.getItem('hhcDemoUser');
        if (demo) {
            setUser(JSON.parse(demo));
            setLoading(false);
            return;
        }
        if (!auth) { setLoading(false); return; }
        const unsubscribe = onAuthStateChanged(auth, user => {
            if (user) {
                setUser(user);
            }
            else if (!localStorage.getItem('hhcDemoUser')) {
                setUser({});
            }
            setLoading(false);
        });
        return () => unsubscribe;
    }, [auth]);

    return {
        user,
        loading,
        setUser,
        setError,
        error,
        signInGoogle,
        signInEmailPass,
        signInDemo,
        isAdmin,
        logOut,
        createUser,
        setUserFullName
    };
};

export default useFirebase;