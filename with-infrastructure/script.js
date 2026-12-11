const VALID_LOGIN = 'admin';
const VALID_PASSWORD = 'password123';

function getElement(id) {
  return document.getElementById(id);
}

const validateLogin = (login) => {
  if (login.length < 3) {
    return 'Логин должен содержать минимум 3 символа';
  }
  if (login.length > 20) {
    return 'Логин не должен превышать 20 символов';
  }
  if (!/^[a-zA-Z0-9_]+$/.test(login)) {
    return 'Логин может содержать только буквы, цифры и _';
  }
  return '';
};

const validatePassword = (password) => {
  if (password.length < 8) {
    return 'Пароль должен содержать минимум 8 символов';
  }
  return '';
};

function showError(fieldId, message) {
  const errorElement = getElement(fieldId + '-error');
  const inputElement = getElement(fieldId);
  if (errorElement) {
    errorElement.textContent = message;
  }
  if (message && inputElement) {
    inputElement.classList.add('shake');
    setTimeout(() => inputElement.classList.remove('shake'), 400);
  }
}

function clearErrors() {
  const errorElements = document.querySelectorAll('.field__error');
  errorElements.forEach((el) => {
    el.textContent = '';
  });
  const formMessage = getElement('form-message');
  if (formMessage) {
    formMessage.textContent = '';
    formMessage.className = 'form-message';
  }
}

const showFormMessage = (message, isError) => {
  const formMessage = getElement('form-message');
  if (formMessage) {
    formMessage.textContent = message;
    if (isError) {
      formMessage.classList.add('form-message--error');
    } else {
      formMessage.classList.remove('form-message--error');
    }
  }
};

const saveLoginToStorage = (login, remember) => {
  if (remember) {
    localStorage.setItem('savedLogin', login);
  } else {
    localStorage.removeItem('savedLogin');
  }
};

const restoreSavedLogin = () => {
  const savedLogin = localStorage.getItem('savedLogin');
  const loginInput = getElement('login');
  const rememberCheckbox = getElement('remember');
  if (savedLogin && loginInput) {
    loginInput.value = savedLogin;
    if (rememberCheckbox) {
      rememberCheckbox.checked = true;
    }
  }
};

function handleFormSubmit(event) {
  event.preventDefault();
  clearErrors();

  const loginInput = getElement('login');
  const passwordInput = getElement('password');
  const rememberCheckbox = getElement('remember');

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

const loginForm = getElement('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', handleFormSubmit);
}

restoreSavedLogin();