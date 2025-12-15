import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { mockVerify2FAApi } from '../api/mockAuthApi';

function TwoFactorForm({ userId, on2FAVerified, onBackToLogin }) {
  const [code, setCode] = useState('');

  const verify2FAMutation = useMutation({
    mutationFn: (data) => mockVerify2FAApi(data.userId, data.code),
    onSuccess: (data) => {
      on2FAVerified(data.token);
    },
    onError: (error) => {
      console.error('Ошибка 2FA:', error);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    verify2FAMutation.reset();
    verify2FAMutation.mutate({ userId, code });
  };

  return (
    <div className="form-container">
      <h2>Двухфакторная аутентификация</h2>
      <p>Пожалуйста, введите 6-значный код из вашего приложения для аутентификации.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="2fa-code">Код 2FA:</label>
          <input
            type="text"
            id="2fa-code"
            placeholder="Например, 123456"
            maxLength="6"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={verify2FAMutation.isLoading}
          />
        </div>

        {verify2FAMutation.isError && (
          <div className="error-message">
            {verify2FAMutation.error.code === 401 && "Неверный код 2FA. Попробуйте еще раз."}
            {(!verify2FAMutation.error.code || verify2FAMutation.error.code !== 401) && (
              verify2FAMutation.error.message || "Произошла неизвестная ошибка при проверке 2FA."
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={verify2FAMutation.isLoading}
          className="submit-button primary"
        >
          {verify2FAMutation.isLoading ? 'Проверка...' : 'Подтвердить'}
        </button>
        <button
          type="button"
          onClick={onBackToLogin}
          className="submit-button secondary"
          disabled={verify2FAMutation.isLoading}
          style={{ marginTop: '10px' }}
        >
          Назад к логину
        </button>
      </form>

      <div className="test-instructions">
        <h3>Для тестирования 2FA:</h3>
        <p>Код 2FA: <strong>123456</strong> (для пользователя user@example.com)</p>
      </div>
    </div>
  );
}

export default TwoFactorForm;