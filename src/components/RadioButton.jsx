import React from 'react';
import '../styles/components.css';

const RadioButton = ({ label, name, value, checked, onChange }) => {
  return (
    <label className="radio-container">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="visually-hidden"
      />
      <span className="radio-custom"></span>
      <span className="radio-label">{label}</span>
    </label>
  );
};

export default RadioButton;
