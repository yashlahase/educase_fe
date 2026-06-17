import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import '../styles/pages.css';

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="page-wrapper page-content-padding welcome-page">
      <div className="welcome-content">
        <div className="welcome-header">
          <h1 className="welcome-title">Welcome to PopX</h1>
          <p className="welcome-text">
            Experience a seamless way to<br />
            manage your account and profile,
          </p>
        </div>
        
        <div className="welcome-actions">
          <Button variant="primary" onClick={() => navigate('/signup')}>
            Create Account
          </Button>
          <Button variant="secondary" onClick={() => navigate('/login')}>
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
