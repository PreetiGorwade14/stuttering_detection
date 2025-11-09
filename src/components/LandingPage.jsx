// src/components/LandingPage.js
import React, { useState } from 'react';
import HeroSection from './HeroSection';
import AudioRecorder from './AudioRecorder';
import AudioUploader from './AudioUploader';
import AnalyzeButton from './AnalyzeButton';
import ResultsSection from './ResultsSection';
import HistoryPanel from './HistoryPanel';
import '../index.css'; // Import the global CSS

const LandingPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [recordedAudioBlob, setRecordedAudioBlob] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [historyItems, setHistoryItems] = useState([
    { date: '2024-03-01', fileName: 'speech1.wav', result: 'No stuttering detected' },
    { date: '2024-03-05', fileName: 'test_rec.webm', result: 'Mild stuttering detected' },
  ]);

  const handleRecordingComplete = (blob) => {
    setRecordedAudioBlob(blob);
    setSelectedFile(null);
  };

  const handleFileSelected = (file) => {
    setSelectedFile(file);
    setRecordedAudioBlob(null);
  };

  const handleAnalyzeSpeech = () => {
    console.log("Initiating analysis...");
    if (selectedFile || recordedAudioBlob) {
      const fileName = selectedFile ? selectedFile.name : `recorded_audio_${new Date().toLocaleTimeString()}.webm`;
      const resultStatus = Math.random() > 0.5 ? 'Stuttering detected' : 'No stuttering detected';
      const confidence = (Math.random() * 0.3 + 0.7).toFixed(2);

      const newResult = {
        status: resultStatus,
        confidence: `${(confidence * 100).toFixed(0)}%`,
        details: `Analysis completed for ${fileName}.`,
      };
      setAnalysisResult(newResult);

      setHistoryItems(prev => [
        { date: new Date().toLocaleDateString(), fileName: fileName, result: resultStatus },
        ...prev,
      ]);

      alert('Analysis started! (Check console for payload)');
      console.log('Data to send for analysis:', selectedFile || recordedAudioBlob);

      // Reset for next analysis
      setSelectedFile(null);
      setRecordedAudioBlob(null);

    } else {
      alert('Please record or select an audio file first!');
    }
  };

  const canAnalyze = !isRecording && (selectedFile || recordedAudioBlob);

  return (
    <div className="landing-card">
      <HeroSection />

      <div className="options-container">
        <AudioRecorder
          onRecordingComplete={handleRecordingComplete}
          isRecording={isRecording}
          setIsRecording={setIsRecording}
        />
        <div className="options-separator">OR</div>
        <AudioUploader
          onFileSelected={handleFileSelected}
          selectedFile={selectedFile}
        />
      </div>

      {(recordedAudioBlob || selectedFile) && (
        <p className="ready-text">
          {recordedAudioBlob ? 'Recorded audio' : selectedFile.name} ready for analysis.
        </p>
      )}

      <AnalyzeButton onClick={handleAnalyzeSpeech} isDisabled={!canAnalyze} />

      {analysisResult && <ResultsSection analysisResult={analysisResult} />}

      <HistoryPanel historyItems={historyItems} />
    </div>
  );
};

export default LandingPage;