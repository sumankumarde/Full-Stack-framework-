import React from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function App() {
  const isLoggedIn = true; // Just for demo

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 to-blue-100 p-6">
      {isLoggedIn ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;