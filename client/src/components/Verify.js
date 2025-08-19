import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function Verify() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('Verifying your email...');

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/verify/${token}`);
        const data = await res.text();
        setMessage(data);

        // Redirect to login if verification successful
        if (data.toLowerCase().includes('success')) {
          setTimeout(() => {
            navigate('/home');
          }, 3000); // Redirect after 3 seconds
        }
      } catch (err) {
        console.log(err);
        setMessage('Verification failed. Please try again.');
      }
    };
    verifyEmail();
  }, [token, navigate]);

  return (
    <div className="home-container">
      <div className="gradient-overlay">
        <h2 className="home-title" style={{ color: 'green' }}>
          {message}
        </h2>
        {message.toLowerCase().includes('success') && (
          <p style={{ color: 'white' }}>
            Redirecting to login page...
          </p>
        )}
      </div>
    </div>
  );
}
