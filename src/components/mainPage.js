export function createMainPage() {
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
    profileEmail.textContent = 'alexadams@gmail.com';

    let logoutImg = document.createElement('img');
    logoutImg.src = './img/log-out.png';
    logoutImg.alt = 'log-out';
    logoutImg.classList.add('logout');

    profile.append(profileEmail, logoutImg);
    containerNav.append(menu, profile);
    header.append(containerNav);

    let main = document.createElement('main');
    main.classList.add('container');

    let h1 = document.createElement('h1');
    h1.textContent = 'Добро пожаловать, Alex Adams!';

    let pEmail = document.createElement('p');
    pEmail.classList.add('email');
    pEmail.textContent = 'alexadams@gmail.com';

    let walletsSection = document.createElement('section');
    walletsSection.classList.add('wallets');

    let walletsH2 = document.createElement('h2');
    walletsH2.textContent = 'Мои кошельки';

    let cardsContainer = document.createElement('div');
    cardsContainer.classList.add('cards');

    for (let i = 1; i <= 4; i++) {
        let card = document.createElement('div');
        card.classList.add('card', `card${i}`);

        let cardSpan = document.createElement('span');
        cardSpan.textContent = 'Visa';

        let cardSmall = document.createElement('small');
        cardSmall.textContent = 'RUB';

        card.append(cardSpan, cardSmall);
        cardsContainer.append(card);
    }

    let allWalletsLink = document.createElement('a');
    allWalletsLink.href = '#';
    allWalletsLink.textContent = 'Смотреть все кошельки';

    walletsSection.append(walletsH2, cardsContainer, allWalletsLink);

    let transactionsSection = document.createElement('section');
    transactionsSection.classList.add('transactions');

    let transactionsH2 = document.createElement('h2');
    transactionsH2.textContent = 'Последние транзакции';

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
    for (let i = 0; i < 6; i++) {
        let tr = document.createElement('tr');

        let td1 = document.createElement('td');
        td1.textContent = '123232';

        let td2 = document.createElement('td');
        td2.textContent = 'VISA';

        let td3 = document.createElement('td');
        td3.textContent = 'Автомобиль';

        let td4 = document.createElement('td');
        td4.textContent = '43,000,000';

        let td5 = document.createElement('td');
        td5.textContent = '4 дня назад';

        tr.append(td1, td2, td3, td4, td5);
        tbody.append(tr);
    }

    table.append(thead, tbody);

    let allTransactionsLink = document.createElement('a');
    allTransactionsLink.href = '#';
    allTransactionsLink.textContent = 'Смотреть все оплаты';

    transactionsSection.append(transactionsH2, table, allTransactionsLink);

    main.append(h1, pEmail, walletsSection, transactionsSection);
    app.append(header, main);
}

createMainPage();
