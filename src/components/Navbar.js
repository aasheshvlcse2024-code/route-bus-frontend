import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">

            <h2>INTERCITY BUS</h2>

            <div className="nav-links">

                <Link to="/">Home</Link>

                <Link to="/bus">Bus Management</Link>

                <Link to="/route">Route Management</Link>

            </div>

        </nav>
    );
}

export default Navbar;