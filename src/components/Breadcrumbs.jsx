import { Link, useLocation } from 'react-router-dom';

const pageNames = {
    '/catalog': 'Каталог',
    '/favorites': 'Избранное',
    '/reviews': 'Отзывы',
    '/about': 'О проекте',
    '/feedback': 'Обратная связь',
    '/cart': 'Корзина',
    '/account': 'Личный кабинет',
    '/gifts': 'Генератор подарков'
};

export default function Breadcrumbs() {
    const { pathname } = useLocation();

    if (pathname === '/') {
        return null;
    }

    const pageName =
        pageNames[pathname] || 'Страница не найдена';

    return (
        <nav
            className="container breadcrumbs"
            aria-label="Хлебные крошки"
        >
            <ol className="breadcrumbs__list">

                <li className="breadcrumbs__item">

                    <Link
                        className="breadcrumbs__link"
                        to="/"
                    >
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="m3 10 9-7 9 7" />
                            <path d="M5 9v12h14V9" />
                            <path d="M9 21v-8h6v8" />
                        </svg>

                        Главная
                    </Link>

                </li>

                <li className="breadcrumbs__item">

                    <span
                        className="breadcrumbs__separator"
                        aria-hidden="true"
                    >
                        ›
                    </span>

                    <span
                        className="breadcrumbs__current"
                        aria-current="page"
                    >
                        {pageName}
                    </span>

                </li>

            </ol>
        </nav>
    );
}