import React from 'react';
import '../styles/components.css';

const FloatingLabelInput = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  ...props
}) => {
  return (
    <div className="input-group">
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`input-field ${error ? 'input-field-error' : ''}`}
        {...props}
      />
      <label htmlFor={name} className="input-label">
        {label}
      </label>
      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
};

export default FloatingLabelInput;
