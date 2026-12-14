import { useState } from 'react';

const VALID_LOGIN = 'admin';
const VALID_PASSWORD = 'password123';

export function LoginForm() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const validateLogin = (value: string): string => {
    if (value.length < 3) return 'Логин должен содержать минимум 3 символа';
    if (value.length > 20) return 'Логин не должен превышать 20 символов';
    if (!/^[a-zA-Z0-9_]+$/.test(value)) return 'Логин может содержать только буквы, цифры и _';
    return '';
  };

  const validatePassword = (value: string): string => {
    if (value.length < 8) return 'Пароль должен содержать минимум 8 символов';
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setPasswordError('');
    setFormMessage('');

    const loginErr = validateLogin(login);
    const passwordErr = validatePassword(password);

    if (loginErr) {
      setLoginError(loginErr);
      return;
    }
    if (passwordErr) {
      setPasswordError(passwordErr);
      return;
    }

    if (login === VALID_LOGIN && password === VALID_PASSWORD) {
      setFormMessage(`Добро пожаловать, ${login}!`);
      setIsError(false);
      if (remember) {
        localStorage.setItem('savedLogin', login);
      } else {
        localStorage.removeItem('savedLogin');
      }
      setLogin('');
      setPassword('');
    } else {
      setFormMessage('Неверный логин или пароль');
      setIsError(true);
      setLoginError('Проверьте введённые данные');
    }
  };

  return (
    <section className="login-card" aria-labelledby="login-title">
      <h1 id="login-title">Вход в систему</h1>

      <div className="social">
        <button type="button" className="social__button" aria-label="Войти через GitHub">GitHub</button>
        <button type="button" className="social__button" aria-label="Войти через Google">Google</button>
      </div>

      <p className="divider">или</p>

      <form onSubmit={handleSubmit} className="login-form" noValidate>
        <div className="field">
          <label htmlFor="login">Логин</label>
          <input
            id="login"
            name="login"
            type="text"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            required
            minLength={3}
            maxLength={20}
            aria-describedby="login-error"
          />
          <p id="login-error" className="field__error" aria-live="polite">{loginError}</p>
        </div>

        <div className="field">
          <label htmlFor="password">Пароль</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            aria-describedby="password-error"
          />
          <p id="password-error" className="field__error" aria-live="polite">{passwordError}</p>
        </div>

        <div className="field field--checkbox">
          <input
            id="remember"
            name="remember"
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <label htmlFor="remember">Сохранять сессию</label>
        </div>

        <button type="submit" className="submit-button">Войти</button>
        <p className={`form-message ${isError ? 'form-message--error' : ''}`} role="status" aria-live="polite">
          {formMessage}
        </p>
      </form>
    </section>
  );
}