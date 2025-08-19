import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../LandingPage.css';

export default function LandingPage() {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/home');
  };

  return (
    <div className="landing-container">
      <div className="gradient-overlay">
        <h1 className="animated-title">" Beyond Prescriptions: Personal Caring "</h1>
        <h2 className="animated-subtitle">Welcome RxDelivery</h2>
        <button className="continue-btn" onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
}
