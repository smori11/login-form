import { describe, it, expect } from 'vitest';
import { validateLogin, validatePassword } from './utils';

describe('validateLogin', () => {
  it('проходит для валидного логина', () => {
    expect(validateLogin('admin')).toBe('');
  });

  it('отклоняет короче 3 символов', () => {
    expect(validateLogin('ab')).toBe('Логин должен содержать минимум 3 символа');
  });

  it('отклоняет длиннее 20 символов', () => {
    expect(validateLogin('a'.repeat(21))).toBe('Логин не должен превышать 20 символов');
  });

  it('отклоняет спецсимволы', () => {
    expect(validateLogin('user@name')).toBe('Логин может содержать только буквы, цифры и _');
  });
});

describe('validatePassword', () => {
  it('проходит для пароля от 8 символов', () => {
    expect(validatePassword('password123')).toBe('');
  });

  it('отклоняет короче 8 символов', () => {
    expect(validatePassword('short')).toBe('Пароль должен содержать минимум 8 символов');
  });
});