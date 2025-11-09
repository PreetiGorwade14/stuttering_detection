// src/components/AudioUploader.js
import React from 'react';
import '../index.css'; // Import the global CSS

const AudioUploader = ({ onFileSelected, selectedFile }) => {
  const handleFileChange = (event) => {
    onFileSelected(event.target.files[0]);
  };

  return (
    <div className="option-box">
      <h3 className="option-box-title">Upload Audio File</h3>
      <label htmlFor="audio-upload" className="btn-base btn-upload">
        Choose File
      </label>
      <input
        type="file"
        id="audio-upload"
        accept="audio/*"
        onChange={handleFileChange}
        style={{ display: 'none' }} /* Still inline, as it's a functional style */
      />
      {selectedFile && (
        <p className="option-box-status-text">Selected: {selectedFile.name}</p>
      )}
    </div>
  );
};

export default AudioUploader;