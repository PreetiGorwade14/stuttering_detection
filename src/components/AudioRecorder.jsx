// src/components/AudioRecorder.js
import React, { useState, useRef } from 'react';
import '../index.css'; // Import the global CSS

const AudioRecorder = ({ onRecordingComplete, isRecording, setIsRecording }) => {
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        onRecordingComplete(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Could not start recording. Please ensure microphone access is granted.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="option-box">
      <h3 className="option-box-title">Record Live Audio</h3>
      {isRecording ? (
        <button onClick={stopRecording} className="btn-base btn-stop">
          <span className="recording-indicator">🔴 Recording...</span> Stop Recording
        </button>
      ) : (
        <button onClick={startRecording} className="btn-base btn-record">
          Start Recording
        </button>
      )}
    </div>
  );
};

export default AudioRecorder;