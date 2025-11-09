// src/components/HeroSection.js
import React from 'react';
import '../index.css'; // Import the global CSS

const HeroSection = () => {
  return (
    <div className="hero-section">
      <span className="hero-mic-icon">🎙️</span>
      <h1 className="hero-title">STUTTER AI Analysis</h1>
      <p className="hero-subtitle">Record or upload audio to detect stuttering patterns.</p>
    </div>
  );
};

export default HeroSection;