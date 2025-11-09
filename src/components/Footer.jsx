// src/components/Footer.js
import React from 'react';
import '../index.css'; // Import the global CSS

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} STUTTER AI. All rights reserved.</p>
    </footer>
  );
};

export default Footer;