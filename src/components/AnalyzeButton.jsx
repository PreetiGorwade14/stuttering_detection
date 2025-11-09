// src/components/AnalyzeButton.js
import React from 'react';
import '../index.css'; // Import the global CSS

const AnalyzeButton = ({ onClick, isDisabled }) => {
  return (
    <button
      onClick={onClick}
      className="btn-base btn-analyze"
      disabled={isDisabled}
    >
      ANALYZE SPEECH
    </button>
  );
};

export default AnalyzeButton;