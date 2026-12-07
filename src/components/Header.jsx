import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navigation = [
    { path: '/', title: 'Главная' },
    { path: '/catalog', title: 'Каталог' },
    { path: '/favorites', title: 'Избранное' },
    { path: '/reviews', title: 'Отзывы' },
    { path: '/about', title: 'О проекте' },
    { path: '/feedback', title: 'Обратная связь' },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <a className="skip-link" href="#main-content"
                onClick={(event) => {
                    event.preventDefault();
                    const main = document.getElementById('main-content');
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
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        ☰ <span>Меню</span>
                    </button>

                    <nav
                        className={`nav ${menuOpen ? 'open' : ''}`}
                        id="main-nav"
                        aria-label="Основная навигация"
                    >
                        {navigation.map((item) => (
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
                    </nav>

                </div>
            </header>
        </>
    );
}