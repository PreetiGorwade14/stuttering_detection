// src/components/Navbar.js (No changes from previous step needed)
import React from 'react';
import '../index.css';

const Navbar = ({ toggleSidebar }) => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button onClick={toggleSidebar} className="navbar-menu-button">
          ☰
        </button>
        <div className="navbar-logo">
          <span className="navbar-logo-icon">🎙️</span> STUTTER AI
        </div>
      </div>
      <div className="navbar-nav-links">
        <a href="#" className="navbar-link">Home</a>
        <a href="#" className="navbar-link">About</a>
        <a href="#" className="navbar-link">Contact</a>
        <a href="#" className="navbar-link">Login</a>
        <a href="#" className="navbar-link">Sign Up</a>
      </div>
    </nav>
  );
};

export default Navbar;