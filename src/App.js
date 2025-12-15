import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import TwoFactorForm from './components/TwoFactorForm';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [userIdFor2FA, setUserIdFor2FA] = useState(null);
  const [authToken, setAuthToken] = useState(null);

  const handleLoginSuccess = (token) => {
    setAuthToken(token);
    setCurrentScreen('success');
    alert('Успешный вход! Токен: ' + token);
    console.log('User logged in with token:', token);
  };

  const handleRequires2FA = (userId) => {
    setUserIdFor2FA(userId);
    setCurrentScreen('2fa');
  };

  const handle2FAVerified = (token) => {
    setAuthToken(token);
    setCurrentScreen('success');
    alert('2FA успешно подтверждена! Токен: ' + token);
    console.log('2FA verified. User token:', token);
  };

  const handleBackToLogin = () => {
    setCurrentScreen('login');
    setUserIdFor2FA(null);
  };

  const handleLogout = () => {
    setCurrentScreen('login');
    setAuthToken(null);
    setUserIdFor2FA(null);
    alert('Вы вышли из системы.');
  };

  return (
    <div className="App">
      <header className="App-header">
        {currentScreen === 'login' && (
          <LoginForm
            onLoginSuccess={handleLoginSuccess}
            onRequires2FA={handleRequires2FA}
          />
        )}

        {currentScreen === '2fa' && (
          <TwoFactorForm
            userId={userIdFor2FA}
            on2FAVerified={handle2FAVerified}
            onBackToLogin={handleBackToLogin}
          />
        )}

        {currentScreen === 'success' && (
          <div className="form-container success-screen">
            <h2>Добро пожаловать!</h2>
            <p>Вы успешно вошли в систему.</p>
            <p>Ваш токен аутентификации: <code>{authToken}</code></p>
            <button onClick={handleLogout} className="submit-button primary">
              Выйти
            </button>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;