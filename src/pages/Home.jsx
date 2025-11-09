import React from "react";
import HeroSection from "../components/HeroSection";
import UploadSection from "../components/UploadSection";
import RecordSection from "../components/AudioRecorder";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleProtectedAction = (callback) => {
    if (!user) {
      navigate("/login");
    } else {
      callback();
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <HeroSection />

      <div className="grid md:grid-cols-2 gap-10">
        <div onClick={() => handleProtectedAction(() => {})}>
          <UploadSection />
        </div>
        <div onClick={() => handleProtectedAction(() => {})}>
          <RecordSection />
        </div>
      </div>
    </div>
  );
}
