import React from 'react';
import { useNavigate } from 'react-router-dom';
import avatarImage from '../assets/avatar.png';
import '../styles/pages.css';

const ProfilePage = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    onLogout();
    navigate('/');
  };

  const handleCameraClick = () => {
    alert('Change profile photo option triggered!');
  };

  return (
    <div className="page-wrapper">
      {/* Sticky Header */}
      <div className="profile-header">
        <button onClick={handleBack} className="back-btn" aria-label="Go back and logout">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <span className="profile-header-title">Account Settings</span>
      </div>

      <div className="page-body-scroll">
        <div className="profile-card-section">
          {/* Profile Card Row */}
          <div className="profile-meta-row">
            <div className="profile-avatar-container">
              <img src={avatarImage} alt={user.name} className="profile-avatar" />
              <div className="avatar-camera-badge" onClick={handleCameraClick} title="Upload photo">
                <svg className="avatar-camera-icon" viewBox="0 0 24 24">
                  <path d="M4 4h3l2-3h6l2 3h3c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm8 3c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z"/>
                </svg>
              </div>
            </div>
            
            <div className="profile-details">
              <h2 className="profile-name">{user.name}</h2>
              <span className="profile-email">{user.email}</span>
            </div>
          </div>

          {/* Description Text with exact capitalization matching the design screenshot */}
          <p className="profile-description">
            Manage your personal details, update your profile photo, and keep your account information accurate and up to date. Your settings are always just a tap away.
          </p>
        </div>

        {/* Dashed separators */}
        <hr className="dashed-separator" />
        
        {/* Space filler between separators, similar to screenshot */}
        <div className="profile-space-fill"></div>
        
        <hr className="dashed-separator" />
      </div>
    </div>
  );
};

export default ProfilePage;
