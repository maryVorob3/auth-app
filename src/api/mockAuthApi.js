const simulateNetworkDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockLoginApi = async (credentials) => {
  await simulateNetworkDelay(2000);

  const { email, password } = credentials;

  if (email === 'user@example.com' && password === 'password123') {
    return {
      message: 'Вход успешен, требуется 2FA.',
      requires2FA: true,
      userId: 'uniqueUserId_123',
    };
  }
  if (email === 'admin@example.com' && password === 'adminpass') {
    return {
      message: 'Успешный вход без 2FA.',
      requires2FA: false,
      token: 'fake-admin-jwt-token',
    };
  }
  if (email === 'wrong@example.com' || password === 'wrongpass') {
    throw {
      message: 'Неверный логин или пароль. Пожалуйста, проверьте ваши данные.',
      code: 401,
    };
  }
  if (email === 'servererror@example.com') {
    throw {
      message: 'Внутренняя ошибка сервера. Попробуйте еще раз позже.',
      code: 500,
    };
  }
  throw {
    message: 'Произошла непредвиденная ошибка. Пожалуйста, свяжитесь с поддержкой.',
    code: 400,
  };
};

export const mockVerify2FAApi = async (userId, code) => {
  await simulateNetworkDelay(1500);

  if (userId === 'uniqueUserId_123' && code === '123456') {
    return {
      message: 'Код двухфакторной аутентификации успешно подтвержден.',
      token: 'fake-user-jwt-token',
    };
  }
  if (userId === 'uniqueUserId_123' && code !== '123456') {
    throw {
      message: 'Неверный код 2FA. Пожалуйста, попробуйте еще раз.',
      code: 401,
    };
  }
  throw {
    message: 'Ошибка при проверке кода 2FA. Пожалуйста, обратитесь в поддержку.',
    code: 400,
  };
};