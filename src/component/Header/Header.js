import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import useAuth from '../../Hooks/useAuth';
import './Header.css'
const Header = () => {
    // Retrieved firebase methos, state from custom hook
    const { user, logOut, isAdmin } = useAuth();
    return (
        <>
            <header>
                <nav className="navbar navbar-expand-lg" data-navbar-on-scroll="data-navbar-on-scroll">
                    <div className="container">
                        <Link className="navbar-brand" to="/">
                            <img loading="lazy" className="img-fluid" src="/images/hhc-logo.png" alt="Hero Health Care" />
                        </Link>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                            data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                            aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <Link className="nav-link active" to="/">Home</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/services">Services</Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle" href="/" id="navbarDropdown" role="button"
                                        data-bs-toggle="dropdown" aria-expanded="false">
                                        Who We Are
                                    </a>
                                    <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                                        <li><Link className="dropdown-item" to="about">About Us</Link></li>
                                        <li><Link className="dropdown-item" to="contact">Contact Us</Link></li>
                                        <li>
                                            <hr className="dropdown-divider" />
                                        </li>
                                        <li><Link className="dropdown-item" to="faq">FAQ</Link></li>
                                    </ul>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link active" to="/doctors">Doctors</Link>
                                </li>
                                {
                                    !user?.email &&
                                    <>
                                        <li className="nav-item">
                                            <NavLink className="nav-link"
                                                to="/account"
                                                style={({ isActive }) => isActive ? {
                                                    fontWeight: "bold",
                                                    color: "#636"
                                                } : undefined}>
                                                User Account
                                            </NavLink>
                                        </li>
                                    </>
                                }
                                {
                                    user?.email ?
                                        <>
                                            <li className="nav-item">
                                                <NavLink className="nav-link"
                                                    to="/appointment"
                                                    style={({ isActive }) => isActive ? {
                                                        fontWeight: "bold",
                                                        color: "#636"
                                                    } : undefined}>
                                                    Appointment
                                                </NavLink>
                                            </li>
                                            {isAdmin &&
                                                <li className="nav-item">
                                                    <NavLink className="nav-link"
                                                        to="/dashboard"
                                                        style={({ isActive }) => isActive ? {
                                                            fontWeight: "bold",
                                                            color: "#636"
                                                        } : undefined}>
                                                        Dashboard
                                                    </NavLink>
                                                </li>}
                                            <li className="nav-item">
                                                <NavLink onClick={logOut} className="nav-link"
                                                    to="/home"
                                                    style={({ isActive }) => isActive ? {
                                                        fontWeight: "bold",
                                                        color: "#636"
                                                    } : undefined}>
                                                    LogOut
                                                </NavLink>
                                            </li>
                                            {/* Display User name if provided otherwise show anonymousUser  */}
                                            <li className="nav-item">
                                                <Link className="nav-link disabled" to="/" tabIndex="-1" aria-disabled="true">
                                                    {user?.displayName ? user.displayName : 'AnonymousUser'}
                                                </Link>
                                            </li>
                                        </> : ''
                                }
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    );
};

export default Header;