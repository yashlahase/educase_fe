import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingLabelInput from '../components/FloatingLabelInput';
import RadioButton from '../components/RadioButton';
import Button from '../components/Button';
import '../styles/pages.css';

const SignupPage = ({ onSignup }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes', // Selected by default in design
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleRadioChange = (e) => {
    setFormData((prev) => ({ ...prev, isAgency: e.target.value }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10,12}$/.test(formData.phone.trim().replace(/[-+() ]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    onSignup({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company || 'Not Specified',
      isAgency: formData.isAgency,
    });
    navigate('/profile');
  };

  return (
    <div className="page-wrapper page-content-padding page-body-scroll">
      <div className="form-header">
        <h1 className="form-title">Create your PopX account</h1>
      </div>

      <form onSubmit={handleSubmit} className="form-body">
        <div className="form-fields">
          <FloatingLabelInput
            label="Full Name*"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter full name"
            error={errors.name}
            required
          />
          <FloatingLabelInput
            label="Phone number*"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            error={errors.phone}
            required
          />
          <FloatingLabelInput
            label="Email address*"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
            error={errors.email}
            required
          />
          <FloatingLabelInput
            label="Password*"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            error={errors.password}
            required
          />
          <FloatingLabelInput
            label="Company name"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Enter company name"
            error={errors.company}
          />
        </div>

        <div className="radio-section">
          <label className="radio-section-label">
            Are you an Agency?<span>*</span>
          </label>
          <div className="radio-options-row">
            <RadioButton
              label="Yes"
              name="isAgency"
              value="yes"
              checked={formData.isAgency === 'yes'}
              onChange={handleRadioChange}
            />
            <RadioButton
              label="No"
              name="isAgency"
              value="no"
              checked={formData.isAgency === 'no'}
              onChange={handleRadioChange}
            />
          </div>
        </div>

        <div className="signup-btn-container">
          <Button type="submit" variant="primary">
            Create Account
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SignupPage;
