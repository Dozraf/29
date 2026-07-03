export function createRegPage() {
    let app = document.getElementById('app');

    let formContainer = document.createElement('div');
    formContainer.classList.add('form-container');

    let h1 = document.createElement('h1');
    h1.classList.add('reg-text');
    h1.textContent = 'Регистрация';

    let form = document.createElement('form');
    form.classList.add('form');
    form.action = '';

    let inputEmail = document.createElement('input');
    inputEmail.classList.add('inputs');
    inputEmail.type = 'email';
    inputEmail.placeholder = 'Почта';

    let inputName = document.createElement('input');
    inputName.classList.add('inputs');
    inputName.type = 'text';
    inputName.placeholder = 'Имя';

    let inputLastName = document.createElement('input');
    inputLastName.classList.add('inputs');
    inputLastName.type = 'text';
    inputLastName.placeholder = 'Фамилия';

    let inputPassword = document.createElement('input');
    inputPassword.classList.add('inputs');
    inputPassword.type = 'password';
    inputPassword.placeholder = 'Пароль';

    let button = document.createElement('button');
    button.classList.add('btn1');
    button.textContent = 'Продолжить';

    let a = document.createElement('a');
    a.classList.add('sign-up');
    a.href = 'sign-in.html';
    a.textContent = 'Войти в акккаунт';

    form.append(inputEmail, inputName, inputLastName, inputPassword);
    formContainer.append(h1, form, button, a);
    app.append(formContainer);
}

createRegPage();
