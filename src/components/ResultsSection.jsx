// src/components/ResultsSection.js
import React from 'react';
import '../index.css'; // Import the global CSS

const ResultsSection = ({ analysisResult }) => {
  return (
    <div className="results-container">
      <h3 className="results-title">Analysis Results</h3>
      {analysisResult ? (
        <div className="results-card">
          <p className="results-text">Status: {analysisResult.status}</p>
          <p className="results-text">Confidence: {analysisResult.confidence}</p>
          <p className="results-detail-text">{analysisResult.details}</p>
        </div>
      ) : (
        <p className="results-no-results-text">No analysis performed yet.</p>
      )}
    </div>
  );
};

export default ResultsSection;