import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import MobileFrame from './components/MobileFrame';
import AppRoutes from './routes/AppRoutes';

// Import CSS Design Tokens & Layouts
import './styles/variables.css';
import './styles/global.css';
import './styles/components.css';
import './styles/pages.css';

// Default state matching design mockup for "Marry Doe" on Screen 4
const DEFAULT_USER = {
  name: 'Marry Doe',
  email: 'Marry@Gmail.com',
  phone: '8765432109',
  company: 'PopX Studio',
  isAgency: 'yes',
};

function App() {
  const [user, setUser] = useState(DEFAULT_USER);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleSignup = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    // Reset to mockup defaults on logout/back action
    setUser(DEFAULT_USER);
  };

  return (
    <Router>
      <div className="app-container">
        <MobileFrame>
          <AppRoutes
            user={user}
            onLogin={handleLogin}
            onSignup={handleSignup}
            onLogout={handleLogout}
          />
        </MobileFrame>
      </div>
    </Router>
  );
}

export default App;
