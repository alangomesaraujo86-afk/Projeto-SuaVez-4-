import React, { useState } from 'react';
import { AuthContainer } from './components/AuthContainer';
import Dashboard from './components/Dashboard';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
        <AuthContainer onLoginSuccess={handleLoginSuccess} />
      </div>
    );
  }

  return <Dashboard onLogout={handleLogout} />;
}
