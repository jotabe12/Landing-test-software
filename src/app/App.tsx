import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import LandingPage from './components/LandingPage';

export default function App() {
  const [view, setView] = useState<'home' | 'login' | 'register'>('home');

  if (view === 'home') {
    return <LandingPage onNavigateToLogin={() => setView('login')} onNavigateToRegister={() => setView('register')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      {view === 'login' ? (
        <Login
          onSwitchToRegister={() => setView('register')}
          onBackToHome={() => setView('home')}
        />
      ) : (
        <Register
          onSwitchToLogin={() => setView('login')}
          onBackToHome={() => setView('home')}
        />
      )}
    </div>
  );
}