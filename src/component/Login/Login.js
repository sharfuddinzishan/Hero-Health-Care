import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuth from './../../Hooks/useAuth';
import GoogleButton from './../GoogleButton/GoogleButton';

const Login = () => {
    // Retrieved firebase methos, state from custom hook
    const { signInGoogle, signInEmailPass, signInDemo, error, setError } = useAuth();
    const [mail, setMail] = useState();
    const [password, setPassword] = useState();
    const location = useLocation();
    const history = useNavigate();
    const redirect_uri = location.state?.from || '/home';

    // Get Input Values
    const handleInput = e => {
        if (e.target.type === 'email')
            setMail(e.target.value)
        else
            setPassword(e.target.value)
    }

    // Google POP up login 
    const handleGoogleLogin = () => {
        signInGoogle()
            .then(() => {
                console.log('hello ' + redirect_uri)
                // window.location = '/home';
                setError('');
                console.log('Hi ', redirect_uri)
                history(redirect_uri);
            })
    }

    // Handle login form with given password and email
    const handleLoginForm = (e) => {
        e.preventDefault();
        // Demo account hole Firebase charai login hobe
        if (mail === 'admin@herohealthcare.com' || mail === 'user@herohealthcare.com') {
            signInDemo(mail, password)
                .then(() => {
                    setError('');
                    history(mail === 'admin@herohealthcare.com' ? '/dashboard' : redirect_uri);
                })
                .catch(error => setError(error.message))
            return;
        }
        signInEmailPass(mail, password)
            .then(() => {
                setError('');
                // window.location = '/home';
                history(redirect_uri);
            })
            .catch(error => {
                setError(error.message)
            })
    }
    return (
        <>
            <div className="container p-5">
                <h1 className="text-center">Login Panel</h1>
                {error?.length ? <p className="h6 text-muted">{error}</p> : ''}
                <form onSubmit={handleLoginForm}>
                    <div className="mb-3">
                        <label className="form-label">Email address</label>
                        <input onBlur={handleInput} type="email" className="form-control" required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input onBlur={handleInput} type="password" className="form-control" required />
                    </div>
                    <button type="submit" className="btn btn-primary">Login</button>
                </form>
                <GoogleButton onClick={handleGoogleLogin}></GoogleButton>

                {/* Demo Account Info */}
                <div className="card mx-auto mt-4 p-3 text-center" style={{ maxWidth: '450px' }}>
                    <h5>Demo Account</h5>
                    <p className="mb-1"><b>Demo Admin:</b> admin@herohealthcare.com / 123456</p>
                    <p className="mb-0"><b>Demo User:</b> user@herohealthcare.com / 123456</p>
                </div>
            </div>
        </>
    );
};

export default Login;