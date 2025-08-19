import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Home.css';

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Verification email sent. Please check your inbox.');
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      console.log(err);
      setMessage('Registration failed');
    }
  };

  const handleBackToLogin = () => {
    navigate('/home');
  };

  return (
    <div className="home-container">
      <div className="gradient-overlay">
        <h2 className="home-title">Register for RxDelivery</h2>
        <form className="login-form" onSubmit={handleRegister}>
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="login-btn">Register</button>
        </form>
        {message && <p style={{ color: 'green' }}>{message}</p>}
        <p className="register-text">
          Already have an account? <span onClick={handleBackToLogin}>Login</span>
        </p>
      </div>
    </div>
  );
}

