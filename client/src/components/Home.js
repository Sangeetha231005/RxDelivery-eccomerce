import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import googleLogo from '../assets/Google.png';
import '../Home.css';

export default function Home() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleGoogleLogin = () => {
    window.open('http://localhost:5000/auth/google', '_self');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        navigate('/dashboard');
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.log(err);
      alert('Login failed');
    }
  };

  const handleRegister = () => {
    navigate('/register');
  };

  return (
    <div className="home-container">
      <div className="gradient-overlay">
        <h2 className="home-title">Login to RxDelivery</h2>
        <form className="login-form" onSubmit={handleLogin}>
          <input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className="login-btn">Login</button>
        </form>
        <p className="or-text">OR</p>
        <button className="google-btn" onClick={handleGoogleLogin}>
          <img src={googleLogo} alt="Google" className="google-logo" /> Continue with Google
        </button>
        <p className="register-text">Don't have an account? <span onClick={handleRegister}>Register</span></p>
      </div>
    </div>
  );
}
