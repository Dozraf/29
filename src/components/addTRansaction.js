export function createAddTransactionPage() {
    let app = document.getElementById('app');

    let formContainer = document.createElement('div');
    formContainer.classList.add('form-container');

    let h1 = document.createElement('h1');
    h1.classList.add('reg-text2');
    h1.textContent = 'Добавить транзакцию';

    let form = document.createElement('form');
    form.classList.add('form');

    let inputWallet = document.createElement('input');
    inputWallet.classList.add('inputs');
    inputWallet.type = 'text';
    inputWallet.placeholder = 'Из кошелька';

    let inputAmount = document.createElement('input');
    inputAmount.classList.add('inputs');
    inputAmount.type = 'text';
    inputAmount.placeholder = 'Сумма';

    let inputCategory = document.createElement('input');
    inputCategory.classList.add('inputs');
    inputCategory.type = 'text';
    inputCategory.placeholder = 'Категория';

    let button = document.createElement('button');
    button.classList.add('btn1');
    button.textContent = 'Добавить';

    form.append(inputWallet, inputAmount, inputCategory);
    formContainer.append(h1, form, button);
    app.append(formContainer);
}

createAddTransactionPage();
