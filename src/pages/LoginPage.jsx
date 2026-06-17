import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingLabelInput from '../components/FloatingLabelInput';
import Button from '../components/Button';
import '../styles/pages.css';

const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Generate a mock name from email prefix for display purposes
    const emailPrefix = formData.email.split('@')[0];
    const displayName = emailPrefix
      .split(/[._-]/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    onLogin({
      name: displayName || 'Marry Doe',
      email: formData.email,
      phone: '8765432109',
      company: 'Freelancer',
      isAgency: 'no',
    });
    navigate('/profile');
  };

  // Button remains disabled (gray) until fields are filled
  const isButtonDisabled = !formData.email || !formData.password;

  return (
    <div className="page-wrapper page-content-padding">
      <div className="form-header">
        <h1 className="form-title">Signin to your PopX account</h1>
        <p className="form-subtitle">
          Please enter your credentials below to<br />
          access your account settings,
        </p>
      </div>

      <form onSubmit={handleSubmit} className="form-body">
        <div className="form-fields">
          <FloatingLabelInput
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
            error={errors.email}
          />
          <FloatingLabelInput
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            error={errors.password}
          />
        </div>

        <div className="login-btn-container">
          <Button
            type="submit"
            variant="primary"
            disabled={isButtonDisabled}
          >
            Login
          </Button>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
