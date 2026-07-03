export function createTransactionsPage() {
    let app = document.getElementById('app');

    let header = document.createElement('header');
    let containerNav = document.createElement('div');
    containerNav.classList.add('container', 'nav');

    let menu = document.createElement('div');
    menu.classList.add('menu');

    let linkMain = document.createElement('a');
    linkMain.href = './main-page.html';
    linkMain.textContent = 'Главная';

    let linkWallets = document.createElement('a');
    linkWallets.href = './myWallets.html';
    linkWallets.textContent = 'Мои кошельки';

    let linkTransactions = document.createElement('a');
    linkTransactions.href = './myTransactions.html';
    linkTransactions.textContent = 'Мои транзакции';

    menu.append(linkMain, linkWallets, linkTransactions);

    let profile = document.createElement('div');
    profile.classList.add('profile');

    let profileEmail = document.createElement('span');
    profileEmail.textContent = 'alexadams@google.com';

    let logoutImg = document.createElement('img');
    logoutImg.src = './img/log-out.png';
    logoutImg.alt = 'log-out';
    logoutImg.classList.add('logout');

    profile.append(profileEmail, logoutImg);
    containerNav.append(menu, profile);
    header.append(containerNav);

    let container = document.createElement('div');
    container.classList.add('container');

    let h1 = document.createElement('h1');
    h1.textContent = 'Мои транзакции';

    let pEmail = document.createElement('p');
    pEmail.classList.add('email');
    pEmail.textContent = 'alexadams@google.com';

    let table = document.createElement('table');
    let thead = document.createElement('thead');
    let trHead = document.createElement('tr');

    let headers = ['ID', 'Отправлено с кошелька', 'Категория', 'Сумма транзакции', 'Когда'];
    headers.forEach(text => {
        let th = document.createElement('th');
        th.textContent = text;
        trHead.append(th);
    });
    thead.append(trHead);

    let tbody = document.createElement('tbody');
    for (let i = 0; i < 18; i++) {
        let tr = document.createElement('tr');

        let td1 = document.createElement('td');
        td1.textContent = '1232312';

        let td2 = document.createElement('td');
        td2.textContent = 'VISA';

        let td3 = document.createElement('td');
        td3.textContent = 'Автомобиль';

        let td4 = document.createElement('td');
        td4.textContent = '414,000,000';

        let td5 = document.createElement('td');
        td5.textContent = '4 дня назад';

        tr.append(td1, td2, td3, td4, td5);
        tbody.append(tr);
    }

    table.append(thead, tbody);

    let addBtn = document.createElement('button');
    addBtn.classList.add('add-btn');
    addBtn.textContent = 'Добавить';

    container.append(h1, pEmail, table, addBtn);
    app.append(header, container);
}

createTransactionsPage();
