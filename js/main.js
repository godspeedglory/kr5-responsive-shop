
'use strict';

/* ========================================
   ТОВАРЫ
======================================== */

const PRODUCTS = [
    {
        id: 'slippers',
        name: 'Тапочки-миньоны',
        price: 1500,
        category: 'Аксессуары',
        description: 'Мягкие домашние тапочки для уютных вечеров.',
        image: 'https://magicmag.net/image/cache/catalog/items/2976/tapochki-minon-7-1398x1398.jpg'
    },
    {
        id: 'mug',
        name: 'Кружка с миньоном',
        price: 700,
        category: 'Посуда',
        description: 'Яркая кружка для любимых напитков.',
        image: 'https://avatars.mds.yandex.net/i?id=903f95cbf3c972680121337d0cf85c90_l-5229226-images-thumbs&n=13'
    },
    {
        id: 'toy',
        name: 'Плюшевый миньон',
        price: 1000,
        category: 'Игрушки',
        description: 'Мягкая игрушка для коллекции и подарка.',
        image: 'https://basket-10.wbbasket.ru/vol1439/part143958/143958250/images/big/1.webp'
    },
    {
        id: 'bedding',
        name: 'Постельное бельё',
        price: 3500,
        category: 'Для дома',
        description: 'Яркий комплект с любимыми персонажами.',
        image: 'https://avatars.mds.yandex.net/get-mpic/5209746/img_id4419014423543863041.jpeg/orig'
    },
    {
        id: 'keychain',
        name: 'Брелок-миньон',
        price: 300,
        category: 'Аксессуары',
        description: 'Небольшой подарок и аксессуар для ключей.',
        image: 'https://avatars.mds.yandex.net/i?id=2a2918624eb78df026f655584a58ede7_l-5232826-images-thumbs&n=13'
    },
    {
        id: 'inflatable',
        name: 'Надувной миньон',
        price: null,
        category: 'Игрушки',
        description: 'Большой весёлый миньон для праздника.',
        image: 'https://avatars.mds.yandex.net/i?id=7a7d14e4db5bb34fc8d44646cedd1a4f_sr-3966851-images-thumbs&n=13'
    },
    {
        id: 'backpack',
        name: 'Рюкзак с миньонами',
        price: 1800,
        category: 'Аксессуары',
        description: 'Удобный рюкзак для прогулок и повседневных дел.',
        image: 'images/minions-backpack.jpg'
    },
    {
        id: 'pillow',
        name: 'Подушка-миньон',
        price: 900,
        category: 'Для дома',
        description: 'Мягкая декоративная подушка для уютной комнаты.',
        image: 'images/minions-pillow.jpg'
    },
    {
        id: 'bottle',
        name: 'Бутылка с миньонами',
        price: 650,
        category: 'Посуда',
        description: 'Практичная бутылка для воды с ярким рисунком.',
        image: 'images/minions-bottle.jpg'
    }
];

/* ========================================
   ОБЩИЕ ФУНКЦИИ
======================================== */

const FAVORITES_KEY = 'mini-shop-favorites';
const REVIEWS_KEY = 'mini-shop-reviews';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function getProduct(id) {
    return PRODUCTS.find(product => product.id === id);
}

function formatPrice(price) {
    return price === null
        ? 'Цена по запросу'
        : `${price.toLocaleString('ru-RU')} ₽`;
}

function readStorage(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

function saveStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

/* ========================================
   УВЕДОМЛЕНИЯ
======================================== */

let toastTimer;

function showToast(message) {
    let element = $('#toast');

    if (!element) {
        element = document.createElement('div');
        element.id = 'toast';
        element.className = 'toast';
        element.setAttribute('role', 'status');
        document.body.append(element);
    }

    element.textContent = message;
    element.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        element.classList.remove('show');
    }, 2800);
}

/* ========================================
   МОБИЛЬНОЕ МЕНЮ
======================================== */

function initMenu() {
    const toggle = $('.menu-toggle');
    const navigation = $('#main-nav');

    if (!toggle || !navigation) return;

    toggle.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('open');

        toggle.setAttribute(
            'aria-expanded',
            String(isOpen)
        );
    });
}

/* ========================================
   ИЗБРАННОЕ
======================================== */

function getFavorites() {
    return readStorage(FAVORITES_KEY);
}

function updateFavoritesButtons() {
    const favorites = getFavorites();

    $$('[data-favorite]').forEach(button => {
        const active = favorites.includes(
            button.dataset.favorite
        );

        const product = getProduct(button.dataset.favorite);

        button.classList.toggle('is-active', active);
        button.textContent = active ? '♥' : '♡';

        button.setAttribute(
            'aria-pressed',
            String(active)
        );

        button.setAttribute(
            'aria-label',
            product
                ? `Избранное: ${product.name}`
                : 'Избранное'
        );
    });
}

function toggleFavorite(id) {
    const favorites = getFavorites();
    const exists = favorites.includes(id);

    const updated = exists
        ? favorites.filter(item => item !== id)
        : [...favorites, id];

    saveStorage(FAVORITES_KEY, updated);

    updateFavoritesButtons();
    renderFavorites();

    showToast(
        exists
            ? 'Товар удалён из избранного'
            : 'Товар добавлен в избранное'
    );
}

/* ========================================
   СОЗДАНИЕ КАРТОЧЕК
======================================== */

function createProductCard(product) {
    const card = document.createElement('article');

    card.className = 'product-card';
    card.dataset.id = product.id;
    card.dataset.name = product.name;
    card.dataset.category = product.category;
    card.dataset.price = product.price ?? 999999;

    card.innerHTML = `
        <div class="product-card__visual">
            <img alt="" loading="lazy">

            <span class="image-fallback" hidden>
                Фото товара
            </span>

            <button
                class="favorite-btn"
                type="button"
                data-favorite="${product.id}"
                aria-label="Добавить в избранное"
            >
                ♡
            </button>
        </div>

        <div class="product-card__body">
            <span class="eyebrow"></span>

            <h3></h3>
            <p></p>

            <div class="product-card__bottom">
                <strong></strong>

                <button
                    class="btn btn--small btn--outline"
                    type="button"
                    data-details="${product.id}"
                >
                    Подробнее
                </button>

                <button
                    class="btn btn--small"
                    type="button"
                    data-order="${product.id}"
                >
                    Заказать
                </button>
            </div>
        </div>
    `;

    const image = card.querySelector('img');
    const fallback = card.querySelector('.image-fallback');

    image.src = product.image;
    image.alt = product.name;

    image.onerror = () => {
        image.hidden = true;
        fallback.hidden = false;
    };

    card.querySelector('.eyebrow').textContent = product.category;
    card.querySelector('h3').textContent = product.name;
    card.querySelector('p').textContent = product.description;
    card.querySelector('strong').textContent = formatPrice(product.price);

    return card;
}

function renderFavorites() {
    const grid = $('#favorites-grid');

    if (!grid) return;

    const favorites = getFavorites();

    const selected = PRODUCTS.filter(product =>
        favorites.includes(product.id)
    );

    grid.replaceChildren(
        ...selected.map(createProductCard)
    );

    const empty = $('#favorites-empty');

    if (empty) {
        empty.hidden = selected.length > 0;
    }

    updateFavoritesButtons();
}

/* ========================================
   КАТАЛОГ: ПОИСК И ФИЛЬТРЫ
======================================== */

function filterCatalog() {
    const grid = $('#catalog-grid');

    if (!grid) return;

    const search = ($('#search')?.value || '')
        .trim()
        .toLowerCase();

    const category = $('#category')?.value || 'all';
    const sort = $('#sort')?.value || 'default';

    const cards = [...grid.querySelectorAll('.product-card')];

    cards.sort((first, second) => {
        const firstPrice = Number(first.dataset.price);
        const secondPrice = Number(second.dataset.price);

        if (sort === 'price-asc') {
            return firstPrice - secondPrice;
        }

        if (sort === 'price-desc') {
            return secondPrice - firstPrice;
        }

        if (sort === 'name') {
            return first.dataset.name.localeCompare(
                second.dataset.name,
                'ru'
            );
        }

        const firstIndex = PRODUCTS.findIndex(
            product => product.id === first.dataset.id
        );

        const secondIndex = PRODUCTS.findIndex(
            product => product.id === second.dataset.id
        );

        return firstIndex - secondIndex;
    });

    let visibleCount = 0;

    cards.forEach(card => {
        const matchesSearch = card.dataset.name
            .toLowerCase()
            .includes(search);

        const matchesCategory =
            category === 'all' ||
            card.dataset.category === category;

        const visible = matchesSearch && matchesCategory;

        card.hidden = !visible;

        if (visible) {
            visibleCount++;
        }

        grid.append(card);
    });

    const count = $('#result-count');
    const empty = $('#catalog-empty');

    if (count) {
        count.textContent = `Найдено товаров: ${visibleCount}`;
    }

    if (empty) {
        empty.hidden = visibleCount > 0;
    }
}

function initCatalog() {
    if (!$('#catalog-grid')) return;

    $('#search')?.addEventListener('input', filterCatalog);
    $('#category')?.addEventListener('change', filterCatalog);
    $('#sort')?.addEventListener('change', filterCatalog);

    $('#reset-filters')?.addEventListener('click', () => {
        if ($('#search')) $('#search').value = '';
        if ($('#category')) $('#category').value = 'all';
        if ($('#sort')) $('#sort').value = 'default';

        filterCatalog();
        showToast('Фильтры сброшены');
    });

    filterCatalog();
}

/* ========================================
   ПОДРОБНЕЕ О ТОВАРЕ
======================================== */

function ensureDetailsDialog() {
    let dialog = $('#details-dialog');

    if (dialog) return dialog;

    dialog = document.createElement('dialog');
    dialog.id = 'details-dialog';
    dialog.className = 'modal';

    dialog.innerHTML = `
        <div class="modal__content">
            <button
                class="modal__close"
                type="button"
                data-details-close
                aria-label="Закрыть"
            >×</button>

            <div class="details-layout">
                <div class="details-layout__image">
                    <img id="details-image" alt="">
                    <span id="details-fallback" hidden>
                        Фото товара
                    </span>
                </div>

                <div class="details-layout__content">
                    <span class="eyebrow" id="details-category"></span>
                    <h2 id="details-title"></h2>
                    <p id="details-description"></p>
                    <strong id="details-price"></strong>

                    <button
                        class="btn"
                        type="button"
                        id="details-order"
                    >
                        Заказать
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.append(dialog);

    return dialog;
}

function openDetails(id) {
    const product = getProduct(id);

    if (!product) return;

    const dialog = ensureDetailsDialog();

    const image = $('#details-image');
    const fallback = $('#details-fallback');

    $('#details-category').textContent = product.category;
    $('#details-title').textContent = product.name;
    $('#details-description').textContent = product.description;
    $('#details-price').textContent = formatPrice(product.price);

    image.hidden = false;
    fallback.hidden = true;

    image.src = product.image;
    image.alt = product.name;

    image.onerror = () => {
        image.hidden = true;
        fallback.hidden = false;
    };

    $('#details-order').dataset.order = product.id;

    if (!dialog.open) {
        dialog.showModal();
    }
}

/* ========================================
   ЗАКАЗ ТОВАРА
======================================== */

function openOrder(id) {
    const product = getProduct(id);
    const dialog = $('#order-dialog');

    if (!product || !dialog) return;

    const orderProductInput = $('#order-product');

    if (orderProductInput) {
        orderProductInput.value = product.name;
    }

    const orderProductName = $('#order-product-name');

    if (orderProductName) {
        orderProductName.textContent = product.name;
    }

    if ($('#details-dialog')?.open) {
        $('#details-dialog').close();
    }

    if (!dialog.open) {
        dialog.showModal();
    }
}

function initOrderForm() {
    const form = $('#order-form');

    if (!form) return;

    form.addEventListener('submit', event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        $('#order-dialog')?.close();
        form.reset();

        showToast(
            'Заявка заполнена. Это демонстрационный сайт: заказ не отправлен на сервер.'
        );
    });
}

/* ========================================
   ОБРАБОТКА КНОПОК
======================================== */

function initButtons() {
    document.addEventListener('click', event => {
        const favoriteButton = event.target.closest('[data-favorite]');

        if (favoriteButton) {
            toggleFavorite(favoriteButton.dataset.favorite);
            return;
        }

        const detailsButton = event.target.closest('[data-details]');

        if (detailsButton) {
            openDetails(detailsButton.dataset.details);
            return;
        }

        const orderButton = event.target.closest('[data-order]');

        if (orderButton) {
            openOrder(orderButton.dataset.order);
            return;
        }

        if (event.target.closest('[data-details-close]')) {
            $('#details-dialog')?.close();
            return;
        }

        if (event.target.closest('[data-close]')) {
            $('#order-dialog')?.close();
        }
    });

    document.addEventListener('click', event => {
        if (event.target.matches('dialog.modal')) {
            event.target.close();
        }
    });
}

/* ========================================
   ОТЗЫВЫ
======================================== */

const DEFAULT_REVIEWS = [
    {
        name: 'Елизавета',
        product: 'Тапочки-миньоны',
        rating: 5,
        message: 'Очень мягкие и удобные тапочки!',
        date: '10.11.2026'
    },
    {
        name: 'Оксана',
        product: 'Кружка с миньоном',
        rating: 5,
        message: 'Яркая кружка, приятно пользоваться.',
        date: '11.11.2026'
    },
    {
        name: 'Покупатель',
        product: 'Плюшевый миньон',
        rating: 4,
        message: 'Милая игрушка, хороший подарок.',
        date: '12.11.2026'
    },
    {
        name: 'Анна',
        product: 'Постельное бельё',
        rating: 5,
        message: 'Красивый комплект, отлично смотрится в комнате.',
        date: '14.11.2026'
    },
    {
        name: 'Мария',
        product: 'Брелок-миньон',
        rating: 5,
        message: 'Маленький, яркий и очень симпатичный!',
        date: '16.11.2026'
    }
];

function renderReviews() {
    const list = $('#review-list');

    if (!list) return;

    const reviews = [
        ...readStorage(REVIEWS_KEY),
        ...DEFAULT_REVIEWS
    ];

    list.replaceChildren();

    reviews.forEach(review => {
        const card = document.createElement('article');
        card.className = 'review-item';

        const name = document.createElement('strong');
        name.textContent = review.name;

        const stars = document.createElement('div');
        stars.className = 'stars';

        const rating = Math.max(
            1,
            Math.min(5, Number(review.rating) || 1)
        );

        stars.textContent = '★'.repeat(rating) + '☆'.repeat(5 - rating);

        const info = document.createElement('small');
        info.className = 'muted';
        info.textContent = `${review.product} · ${review.date}`;

        const message = document.createElement('p');
        message.textContent = review.message;

        card.append(name, stars, info, message);
        list.append(card);
    });
}

function initReviews() {
    renderReviews();

    const form = $('#review-form');

    if (!form) return;

    const productSelect = form.querySelector('[name="product"]');

    if (productSelect) {
        const previousValue = productSelect.value;

        productSelect.replaceChildren(
            new Option('Выберите товар', '')
        );

        PRODUCTS.forEach(product => {
            productSelect.add(
                new Option(product.name, product.name)
            );
        });

        productSelect.value = previousValue || '';
    }

    form.addEventListener('submit', event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        const data = new FormData(form);

        const review = {
            name: String(data.get('name') || '').trim(),
            product: String(data.get('product') || ''),
            rating: Number(data.get('rating')),
            message: String(data.get('message') || '').trim(),
            date: new Date().toLocaleDateString('ru-RU')
        };

        if (!review.name || !review.product || !review.message) {
            return;
        }

        const reviews = readStorage(REVIEWS_KEY);

        reviews.unshift(review);

        saveStorage(REVIEWS_KEY, reviews);

        form.reset();
        renderReviews();

        showToast('Ваш отзыв добавлен!');
    });
}

/* ========================================
   ОБРАТНАЯ СВЯЗЬ
======================================== */

function initFeedback() {
    const form = $('#feedback-form');

    if (!form) return;

    form.addEventListener('submit', event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        form.reset();

        showToast(
            'Форма заполнена. Это демо: сообщение не отправлено на сервер.'
        );
    });
}

/* ========================================
   ЗАПУСК САЙТА
======================================== */

/* ========================================
   ОТЗЫВЫ НА ГЛАВНОЙ
======================================== */


/* ========================================
   ДЕМОНСТРАЦИОННЫЕ ОТЗЫВЫ НА ГЛАВНОЙ
======================================== */


/* ========================================
   ДЕМОНСТРАЦИОННЫЕ ОТЗЫВЫ НА ГЛАВНОЙ
======================================== */

function renderHomeReviews() {
    const container = document.querySelector('#home-reviews-list');

    if (!container) return;

    // На главной всегда показываем одни и те же отзывы
    const reviews = DEFAULT_REVIEWS.slice(0, 3);

    container.replaceChildren();

    reviews.forEach(review => {
        const card = document.createElement('article');
        card.className = 'home-review-card';

        const stars = document.createElement('div');
        stars.className = 'home-review-card__stars';

        const rating = Math.max(
            1,
            Math.min(5, Number(review.rating) || 1)
        );

        stars.textContent =
            '★'.repeat(rating) +
            '☆'.repeat(5 - rating);

        const message = document.createElement('p');
        message.className = 'home-review-card__text';
        message.textContent = `«${review.message}»`;

        const footer = document.createElement('div');
        footer.className = 'home-review-card__footer';

        const name = document.createElement('strong');
        name.textContent = review.name;

        const product = document.createElement('span');
        product.textContent = review.product;

        footer.append(name, product);
        card.append(stars, message, footer);

        container.append(card);
    });
}



function init() {
    initMenu();
    initButtons();
    initCatalog();
    initOrderForm();
    initReviews();
    initFeedback();

    renderFavorites();
    renderHomeReviews();
    updateFavoritesButtons();
}


if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
/* ========================================
   РАБОТА С ДАННЫМИ ТОВАРОВ
======================================== */

// Дополнительные демонстрационные свойства товаров

PRODUCTS.forEach(product => {
    product.inStock = product.id !== 'inflatable';
    product.discount = product.id === 'slippers' ? 10 : 0;
});

/* ========================================
   РАСЧЁТ СКИДКИ
======================================== */

function calculateDiscount(price, discount) {
    if (
        typeof price !== 'number' ||
        typeof discount !== 'number' ||
        price < 0 ||
        discount < 0 ||
        discount > 100
    ) {
        return null;
    }

    const discountAmount = price * discount / 100;
    const finalPrice = price - discountAmount;

    return Math.round(finalPrice * 100) / 100;
}

/* ========================================
   ОПРЕДЕЛЕНИЕ СТАТУСА ТОВАРА
======================================== */

function getProductStatus(product) {
    if (!product.inStock) {
        return 'Нет в наличии';
    }

    if (product.price === null) {
        return 'Цена по запросу';
    }

    if (product.inStock && product.discount > 0) {
        return 'В наличии, действует скидка';
    }

    return 'В наличии';
}

/* ========================================
   ФОРМИРОВАНИЕ КРАТКОГО ОПИСАНИЯ
======================================== */

function getShortDescription(product) {
    return `${product.name} — ${product.category}. ` +
        `${product.description} ` +
        `Цена: ${formatPrice(product.price)}. ` +
        `Статус: ${getProductStatus(product)}.`;
}

/* ========================================
   ВЫВОД РЕЗУЛЬТАТОВ В КОНСОЛЬ
======================================== */

function showProductInformation() {
    const product = PRODUCTS[0];

    console.group('mini shop — информация о товаре');

    console.log('Объект товара:', product);

    console.log('Название:', product.name);
    console.log('Цена:', product.price);
    console.log('Наличие:', product.inStock);
    console.log('Скидка:', product.discount + '%');

    console.log(
        'Форматирование цены:',
        formatPrice(product.price)
    );

    console.log(
        'Цена со скидкой:',
        formatPrice(
            calculateDiscount(
                product.price,
                product.discount
            )
        )
    );

    console.log(
        'Статус товара:',
        getProductStatus(product)
    );

    console.log(
        'Краткое описание:',
        getShortDescription(product)
    );

    console.groupEnd();
}

showProductInformation();
/* ========================================
   ДОСТУПНОСТЬ САЙТА — ARIA
======================================== */

function initAccessibility() {

    // Обозначение текущей страницы
    document.querySelectorAll('.nav a.active').forEach(link => {
        link.setAttribute('aria-current', 'page');
    });

    // Озвучивание количества найденных товаров
    const resultCount = document.querySelector('#result-count');

    if (resultCount) {
        resultCount.setAttribute('role', 'status');
        resultCount.setAttribute('aria-live', 'polite');
        resultCount.setAttribute('aria-atomic', 'true');
    }

    // Доступность модальных окон
    document.querySelectorAll('dialog').forEach((dialog, index) => {
        const heading = dialog.querySelector('h2');

        if (heading) {
            if (!heading.id) {
                heading.id = `dialog-title-${index}`;
            }

            dialog.setAttribute('aria-labelledby', heading.id);
        }
    });

    // Обозначение состояния кнопок избранного
    document.querySelectorAll('[data-favorite]').forEach(button => {
        const product = getProduct(button.dataset.favorite);
        const isFavorite = getFavorites().includes(
            button.dataset.favorite
        );

        button.setAttribute('aria-pressed', String(isFavorite));

        if (product) {
            button.setAttribute(
                'aria-label',
                `Избранное: ${product.name}`
            );
        }
    });
}

/* ========================================
   ОБНОВЛЕНИЕ ARIA-АТРИБУТОВ
======================================== */

function startAccessibility() {
    initAccessibility();

    const observer = new MutationObserver(() => {
        initAccessibility();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

if (document.readyState === 'loading') {
    document.addEventListener(
        'DOMContentLoaded',
        startAccessibility
    );
} else {
    startAccessibility();
}