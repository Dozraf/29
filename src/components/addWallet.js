export function createAddWalletPage() {
    let app = document.getElementById('app');

    let formContainer = document.createElement('div');
    formContainer.classList.add('form-container');

    let h1 = document.createElement('h1');
    h1.classList.add('reg-text2');
    h1.textContent = 'Добавить кошелек';

    let form = document.createElement('form');
    form.classList.add('form');

    let inputName = document.createElement('input');
    inputName.classList.add('inputs');
    inputName.type = 'text';
    inputName.placeholder = 'Имя';

    let inputCurrency = document.createElement('input');
    inputCurrency.classList.add('inputs');
    inputCurrency.type = 'text';
    inputCurrency.placeholder = 'Валюта';

    let button = document.createElement('button');
    button.classList.add('btn1');
    button.textContent = 'Добавить';

    form.append(inputName, inputCurrency);
    formContainer.append(h1, form, button);
    app.append(formContainer);
}

createAddWalletPage();
