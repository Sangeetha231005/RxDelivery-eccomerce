import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaGoogle } from 'react-icons/fa';
import styled, { createGlobalStyle } from 'styled-components';

// Global styles for the login page
const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    min-height: 100vh;
  }
`;

// Styled components
const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
`;

const LoginCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  padding: 40px;
  width: 100%;
  max-width: 450px;

  @media (max-width: 480px) {
    padding: 30px 20px;
  }
`;

const LoginHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;

  h2 {
    color: #2c3e50;
    margin-bottom: 8px;
    font-size: 28px;

    @media (max-width: 480px) {
      font-size: 24px;
    }
  }

  p {
    color: #7f8c8d;
    font-size: 16px;
  }
`;

const ErrorMessage = styled.div`
  background-color: #ffebee;
  color: #c62828;
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 14px;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;

  label {
    display: block;
    margin-bottom: 8px;
    color: #2c3e50;
    font-weight: 500;
  }

  input {
    width: 100%;
    padding: 14px 16px;
    border: 1px solid #dfe6e9;
    border-radius: 8px;
    font-size: 16px;
    transition: border-color 0.3s ease;

    &:focus {
      outline: none;
      border-color: #4caf50;
      box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.2);
    }
  }
`;

const LoginButton = styled.button`
  width: 100%;
  padding: 14px;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-top: 10px;

  &:hover {
    background-color: #3d8b40;
  }

  &:disabled {
    background-color: #a5d6a7;
    cursor: not-allowed;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 25px 0;
  color: #7f8c8d;

  &::before,
  &::after {
    content: "";
    flex: 1;
    border-bottom: 1px solid #dfe6e9;
  }

  span {
    padding: 0 15px;
  }
`;

const GoogleLoginButton = styled.button`
  width: 100%;
  padding: 14px;
  background-color: #4285f4;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  &:hover {
    background-color: #357ae8;
  }

  &:disabled {
    background-color: #a5c5f8;
    cursor: not-allowed;
  }
`;

const GoogleIcon = styled(FaGoogle)`
  font-size: 20px;
`;

const LoginFooter = styled.div`
  margin-top: 25px;
  text-align: center;
  color: #7f8c8d;
  font-size: 14px;
`;

const TextButton = styled.button`
  background: none;
  border: none;
  color: #4caf50;
  cursor: pointer;
  padding: 0;
  font-size: inherit;
  text-decoration: underline;

  &:hover {
    color: #3d8b40;
  }
`;

// Main Login Component
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const response = await axios.post(
        'http://localhost:5000/api/login', 
        { email, password },
        { withCredentials: true }
      );
      
      // Clear storage and reload
      localStorage.clear();
      navigate('/dashboard');
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // Clear all possible client storage
    localStorage.clear();
    sessionStorage.clear();
    
    // Force fresh Google auth with random state parameter
    const state = Math.random().toString(36).substring(7);
    window.location.href = `http://localhost:5000/auth/google?state=${state}&prompt=select_account`;
  };

  return (
    <>
      <GlobalStyle />
      <LoginContainer>
        <LoginCard>
          <LoginHeader>
            <h2>Login to RxDelivery</h2>
            <p>Access your medication dashboard</p>
          </LoginHeader>
          
          {error && (
            <ErrorMessage>
              {error}
            </ErrorMessage>
          )}
          
          <form onSubmit={handleLogin}>
            <FormGroup>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                autoComplete="username"
              />
            </FormGroup>
            
            <FormGroup>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                autoComplete="current-password"
                minLength="6"
              />
            </FormGroup>
            
            <LoginButton type="submit" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
            </LoginButton>
          </form>
          
          <Divider>
            <span>OR</span>
          </Divider>
          
          <GoogleLoginButton onClick={handleGoogleLogin} disabled={isLoading}>
            <GoogleIcon /> Continue with Google
          </GoogleLoginButton>
          
          <LoginFooter>
            <p>
              Don't have an account?{' '}
              <TextButton onClick={() => navigate('/register')}>
                Register here
              </TextButton>
            </p>
            <p>
              <TextButton onClick={() => navigate('/forgot-password')}>
                Forgot password?
              </TextButton>
            </p>
          </LoginFooter>
        </LoginCard>
      </LoginContainer>
    </>
  );
}