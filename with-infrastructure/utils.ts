export const validateLogin = (login: string): string => {
  if (login.length < 3) return 'Логин должен содержать минимум 3 символа';
  if (login.length > 20) return 'Логин не должен превышать 20 символов';
  if (!/^[a-zA-Z0-9_]+$/.test(login)) return 'Логин может содержать только буквы, цифры и _';
  return '';
};

export const validatePassword = (password: string): string => {
  if (password.length < 8) return 'Пароль должен содержать минимум 8 символов';
  return '';
};