import React from 'react';
import '../styles/components.css';

const MobileFrame = ({ children }) => {
  return (
    <div className="mobile-frame">
      <div className="mobile-content">
        {children}
      </div>
    </div>
  );
};

export default MobileFrame;
