import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import { useShop } from '../context/ShopContext.jsx';
import { useAccount } from '../context/AccountContext.jsx';

const navigation = [
    { path: '/', title: 'Главная' },
    { path: '/catalog', title: 'Каталог' },
    { path: '/favorites', title: 'Избранное' },
    { path: '/reviews', title: 'Отзывы' },
    { path: '/about', title: 'О проекте' },
    { path: '/feedback', title: 'Обратная связь' }
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const { cartCount } = useShop();
    const { profile } = useAccount();

    return (
        <>
            <a
                className="skip-link"
                href="#main-content"
                onClick={event => {
                    event.preventDefault();

                    const main = document.getElementById(
                        'main-content'
                    );

                    main?.focus();
                    main?.scrollIntoView();
                }}
            >
                Перейти к основному содержимому
            </a>

            <header className="header">

                <div className="container header__inner">

                    <Link
                        className="brand"
                        to="/"
                        onClick={() => setMenuOpen(false)}
                    >
                        <span className="brand__mark">m.</span>
                        mini<span>shop</span>
                    </Link>

                    <button
                        className="menu-toggle"
                        type="button"
                        aria-controls="main-nav"
                        aria-expanded={menuOpen}
                        onClick={() =>
                            setMenuOpen(previous => !previous)
                        }
                    >
                        ☰ <span>Меню</span>
                    </button>

                    <nav
                        className={`nav ${menuOpen ? 'open' : ''}`}
                        id="main-nav"
                        aria-label="Основная навигация"
                    >

                        {navigation.map(item => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/'}
                                className={({ isActive }) =>
                                    isActive ? 'active' : ''
                                }
                                onClick={() => setMenuOpen(false)}
                            >
                                {item.title}
                            </NavLink>
                        ))}

                        <NavLink
                            to="/gifts"
                            className={({ isActive }) =>
                                `nav-gift ${isActive ? 'active' : ''}`
                            }
                            onClick={() => setMenuOpen(false)}
                            aria-label="Генератор подарков"
                            title="Генератор подарков"
                        >

                            <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <rect
                                    x="3"
                                    y="8"
                                    width="18"
                                    height="4"
                                    rx="1"
                                />

                                <path d="M5 12v9h14v-9" />
                                <path d="M12 8v13" />

                                <path
                                    d="M12 8H8.5a2.5 2.5 0 1 1 2.5-2.5L12 8Z"
                                />

                                <path
                                    d="M12 8h3.5A2.5 2.5 0 1 0 13 5.5L12 8Z"
                                />
                            </svg>

                        </NavLink>

                        <NavLink
                            to="/cart"
                            className={({ isActive }) =>
                                `nav-cart ${isActive ? 'active' : ''}`
                            }
                            onClick={() => setMenuOpen(false)}
                            aria-label={`Корзина, товаров: ${cartCount}`}
                        >

                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M2 3h2l3 13h12l3-10H5" />
                                <circle cx="9" cy="21" r="1" />
                                <circle cx="18" cy="21" r="1" />
                            </svg>

                            Корзина

                            <span className="cart-count">
                                {cartCount}
                            </span>

                        </NavLink>

                        <NavLink
                            to="/account"
                            className={({ isActive }) =>
                                `nav-account ${isActive ? 'active' : ''}`
                            }
                            onClick={() => setMenuOpen(false)}
                            aria-label="Личный кабинет"
                            title="Личный кабинет"
                        >

                            {profile ? (
                                <span className="nav-account__avatar">
                                    {profile.name.charAt(0).toUpperCase()}
                                </span>
                            ) : (
                                <svg
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <circle cx="12" cy="8" r="4" />
                                    <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
                                </svg>
                            )}

                        </NavLink>

                    </nav>

                </div>

            </header>
        </>
    );
}