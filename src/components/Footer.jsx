import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer">

            <div className="container footer__grid">

                <div>
                    <Link className="brand" to="/">
                        <span className="brand__mark">m.</span>
                        mini<span>shop</span>
                    </Link>

                    <p className="footer__tagline">
                        Маленькие миньоны — большое счастье.
                    </p>
                </div>

                <nav
                    className="footer__links"
                    aria-label="Навигация в подвале"
                >
                    <Link to="/">Главная</Link>
                    <Link to="/catalog">Каталог</Link>
                    <Link to="/favorites">Избранное</Link>
                    <Link to="/reviews">Отзывы</Link>
                    <Link to="/about">О проекте</Link>
                    <Link to="/feedback">Обратная связь</Link>
                </nav>

                <div className="footer__contacts">

                    <h3>Контакты</h3>

                    <Link to="/about#contacts">
                        ✉ &nbsp; Электронная почта
                    </Link>

                    <Link to="/about#contacts">
                        ➤ &nbsp; Telegram
                    </Link>

                    <Link to="/about#contacts">
                        VK &nbsp; ВКонтакте
                    </Link>

                </div>

            </div>

            <div className="container footer__bottom">
                © 2026 mini shop. Все права защищены. Учебный проект.
            </div>

        </footer>
    );
}