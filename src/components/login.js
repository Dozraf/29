export function createLoginPage() {
    let app = document.getElementById('app');

    let formContainer = document.createElement('div');
    formContainer.classList.add('form-container');

    let h1 = document.createElement('h1');
    h1.classList.add('reg-text2');
    h1.textContent = 'Войти в аккаунт';

    let form = document.createElement('form');
    form.classList.add('form');

    let inputEmail = document.createElement('input');
    inputEmail.classList.add('inputs');
    inputEmail.type = 'email';
    inputEmail.placeholder = 'Почта';

    let inputPassword = document.createElement('input');
    inputPassword.classList.add('inputs');
    inputPassword.type = 'password';
    inputPassword.placeholder = 'Пароль';

    let button = document.createElement('button');
    button.classList.add('btn1');
    button.textContent = 'Продолжить';

    let a = document.createElement('a');
    a.classList.add('reg-page');
    a.href = 'reg.html';
    a.textContent = 'Регистрация';

    form.append(inputEmail, inputPassword);
    formContainer.append(h1, form, button);
    app.append(formContainer, a);
}

createLoginPage();
