const VALID_LOGIN = 'admin';
const VALID_PASSWORD = 'password123';

function getInput(id: string): HTMLInputElement | null {
  return document.getElementById(id) as HTMLInputElement | null;
}

function getEl(id: string): HTMLElement | null {
  return document.getElementById(id);
}

const validateLogin = (login: string): string => {
  if (login.length < 3) return 'Логин должен содержать минимум 3 символа';
  if (login.length > 20) return 'Логин не должен превышать 20 символов';
  if (!/^[a-zA-Z0-9_]+$/.test(login)) return 'Логин может содержать только буквы, цифры и _';
  return '';
};

const validatePassword = (password: string): string => {
  if (password.length < 8) return 'Пароль должен содержать минимум 8 символов';
  return '';
};

function showError(fieldId: string, message: string): void {
  const errorEl = getEl(fieldId + '-error');
  const inputEl = getInput(fieldId);
  if (errorEl) errorEl.textContent = message;
  if (message && inputEl) {
    inputEl.classList.add('shake');
    setTimeout(() => inputEl.classList.remove('shake'), 400);
  }
}

function clearErrors(): void {
  const errorEls = document.querySelectorAll('.field__error');
  errorEls.forEach((el) => {
    el.textContent = '';
  });
  const formMessage = getEl('form-message');
  if (formMessage) {
    formMessage.textContent = '';
    formMessage.className = 'form-message';
  }
}

const showFormMessage = (message: string, isError: boolean): void => {
  const formMessage = getEl('form-message');
  if (formMessage) {
    formMessage.textContent = message;
    if (isError) formMessage.classList.add('form-message--error');
    else formMessage.classList.remove('form-message--error');
  }
};

const saveLoginToStorage = (login: string, remember: boolean): void => {
  if (remember) localStorage.setItem('savedLogin', login);
  else localStorage.removeItem('savedLogin');
};

const restoreSavedLogin = (): void => {
  const savedLogin = localStorage.getItem('savedLogin');
  const loginInput = getInput('login');
  const rememberCheckbox = getInput('remember');
  if (savedLogin && loginInput) {
    loginInput.value = savedLogin;
    if (rememberCheckbox) rememberCheckbox.checked = true;
  }
};

function handleFormSubmit(event: Event): void {
  event.preventDefault();
  clearErrors();
  const loginInput = getInput('login');
  const passwordInput = getInput('password');
  const rememberCheckbox = getInput('remember');
  if (!loginInput || !passwordInput) return;
  const login = loginInput.value.trim();
  const password = passwordInput.value;
  const remember = rememberCheckbox ? rememberCheckbox.checked : false;
  const loginError = validateLogin(login);
  const passwordError = validatePassword(password);
  if (loginError) {
    showError('login', loginError);
    return;
  }
  if (passwordError) {
    showError('password', passwordError);
    return;
  }
  if (login === VALID_LOGIN && password === VALID_PASSWORD) {
    showFormMessage('Добро пожаловать, ' + login + '!', false);
    saveLoginToStorage(login, remember);
    loginInput.value = '';
    passwordInput.value = '';
  } else {
    showFormMessage('Неверный логин или пароль', true);
    showError('login', 'Проверьте введённые данные');
  }
}

const loginForm = getEl('login-form');
if (loginForm) loginForm.addEventListener('submit', handleFormSubmit);

restoreSavedLogin();