import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { LoginForm } from './LoginForm';

describe('LoginForm', () => {
  it('отображает заголовок', () => {
    render(<LoginForm />);
    expect(screen.getByText('Вход в систему')).toBeTruthy();
  });

  it('показывает ошибку при коротком логине', () => {
    render(<LoginForm />);
    const loginInput = screen.getByLabelText('Логин');
    const submitButton = screen.getByText('Войти');

    fireEvent.change(loginInput, { target: { value: 'ab' } });
    fireEvent.click(submitButton);

    expect(screen.getByText('Логин должен содержать минимум 3 символа')).toBeTruthy();
  });

  it('показывает приветствие при успешном входе', () => {
    render(<LoginForm />);
    const loginInput = screen.getByLabelText('Логин');
    const passwordInput = screen.getByLabelText('Пароль');
    const submitButton = screen.getByText('Войти');

    fireEvent.change(loginInput, { target: { value: 'admin' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    expect(screen.getByText('Добро пожаловать, admin!')).toBeTruthy();
  });
});