import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import WelcomePage from '../pages/WelcomePage';
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import ProfilePage from '../pages/ProfilePage';

const AppRoutes = ({ user, onLogin, onSignup, onLogout }) => {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route
        path="/login"
        element={<LoginPage onLogin={onLogin} />}
      />
      <Route
        path="/signup"
        element={<SignupPage onSignup={onSignup} />}
      />
      <Route
        path="/profile"
        element={<ProfilePage user={user} onLogout={onLogout} />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
