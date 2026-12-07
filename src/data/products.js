const imagesPath = `${import.meta.env.BASE_URL}images/`;

export const PRODUCTS = [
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
        image: `${imagesPath}minions-backpack.jpg`
    },
    {
        id: 'pillow',
        name: 'Подушка-миньон',
        price: 900,
        category: 'Для дома',
        description: 'Мягкая декоративная подушка для уютной комнаты.',
        image: `${imagesPath}minions-pillow.jpg`
    },
    {
        id: 'bottle',
        name: 'Бутылка с миньонами',
        price: 650,
        category: 'Посуда',
        description: 'Практичная бутылка для воды с ярким рисунком.',
        image: `${imagesPath}minions-bottle.jpg`
    }
];

export const CATEGORIES = [
    'Игрушки',
    'Аксессуары',
    'Посуда',
    'Для дома'
];

export function getProduct(id) {
    return PRODUCTS.find(product => product.id === id);
}

export function formatPrice(price) {
    return price === null
        ? 'Цена по запросу'
        : `${price.toLocaleString('ru-RU')} ₽`;
}