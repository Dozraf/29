export function createWalletsPage() {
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
    h1.textContent = 'Мои кошельки';

    let pEmail = document.createElement('p');
    pEmail.classList.add('email');
    pEmail.textContent = 'alexadams@gmail.com';

    let cardsContainer = document.createElement('div');
    cardsContainer.classList.add('cards');

    let cardClasses = ['card1', 'card2', 'card3', 'card4', 'card1', 'card2', 'card3'];
    cardClasses.forEach(className => {
        let card = document.createElement('div');
        card.classList.add('card', className);

        let cardSpan = document.createElement('span');
        cardSpan.textContent = 'Visa';

        let cardSmall = document.createElement('small');
        cardSmall.textContent = 'RUB';

        card.append(cardSpan, cardSmall);
        cardsContainer.append(card);
    });

    let addBtn = document.createElement('button');
    addBtn.classList.add('add-btn');
    addBtn.textContent = 'Добавить';

    main.append(h1, pEmail, cardsContainer, addBtn);
    app.append(header, main);
}

createWalletsPage();
