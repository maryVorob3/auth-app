import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { mockLoginApi } from '../api/mockAuthApi';

function LoginForm({ onLoginSuccess, onRequires2FA }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const loginMutation = useMutation({
    mutationFn: mockLoginApi,
    onSuccess: (data) => {
      if (data.requires2FA) {
        onRequires2FA(data.userId);
      } else {
        onLoginSuccess(data.token);
      }
    },
    onError: (error) => {
      console.error('Ошибка входа:', error);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    loginMutation.reset();
    loginMutation.mutate({ email, password });
  };

  return (
    <div className="form-container">
      <h2>Авторизация</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            placeholder="Введите ваш email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loginMutation.isLoading}
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Пароль:</label>
          <input
            type="password"
            id="password"
            placeholder="Введите ваш пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loginMutation.isLoading}
          />
        </div>


        {loginMutation.isError && (
          <div className="error-message">
            {loginMutation.error.code === 401 && "Неверный логин или пароль. Проверьте введенные данные."}
            {loginMutation.error.code === 500 && "Проблема с сервером. Пожалуйста, попробуйте еще раз позже."}
            {(!loginMutation.error.code || (loginMutation.error.code !== 401 && loginMutation.error.code !== 500)) && (
              loginMutation.error.message || "Произошла неизвестная ошибка."
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={loginMutation.isLoading}
          className="submit-button"
        >
          {loginMutation.isLoading ? 'Вход...' : 'Войти'}
        </button>
      </form>

      <div className="test-instructions">
        <h3>Для тестирования:</h3>
        <p>Email: <strong>user@example.com</strong>, Пароль: <strong>password123</strong> (потребуется 2FA)</p>
        <p>Email: <strong>admin@example.com</strong>, Пароль: <strong>adminpass</strong> (успешный вход без 2FA)</p>
        <p>Email: <strong>wrong@example.com</strong> (неверный логин/пароль)</p>
        <p>Email: <strong>servererror@example.com</strong> (ошибка сервера)</p>
      </div>
    </div>
  );
}

export default LoginForm;