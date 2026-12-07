import { Link } from 'react-router-dom';

import { useAccount } from '../context/AccountContext.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../data/products.js';

export default function Account() {
    const {
        profile,
        saveProfile,
        logout,
        profileOrders,
        totalSpent
    } = useAccount();

    const {
        favorites,
        showToast
    } = useShop();

    function handleSubmit(event) {
        event.preventDefault();

        const data = new FormData(event.currentTarget);

        const name = data.get('name').trim();

        if (name.length < 2) {
            showToast('Введите корректное имя');
            return;
        }

        saveProfile({
            name,
            email: data.get('email'),
            phone: data.get('phone')
        });

        showToast(
            profile
                ? 'Личные данные сохранены'
                : 'Добро пожаловать в mini shop!'
        );
    }

    function handleLogout() {
        logout();
        showToast('Вы вышли из профиля');
    }

    if (!profile) {
        return (
            <section className="container section page-top">

                <div className="account-welcome">

                    <div className="account-welcome__content">

                        <span className="eyebrow">
                            ДОБРО ПОЖАЛОВАТЬ
                        </span>

                        <h1>Личный кабинет</h1>

                        <p>
                            Создайте профиль, чтобы просматривать
                            историю покупок и быстрее оформлять заказы.
                        </p>

                        <img
                            src={`${import.meta.env.BASE_URL}images/minions-hero.png`}
                            alt="Миньон приветствует покупателя"
                        />

                    </div>

                    <div className="account-panel">

                        <h2>Ваш профиль</h2>

                        <p className="muted">
                            Заполните данные для входа
                            в демонстрационный кабинет.
                        </p>

                        <form
                            className="account-form"
                            onSubmit={handleSubmit}
                        >

                            <label>
                                Ваше имя

                                <input
                                    name="name"
                                    placeholder="Введите имя"
                                    autoComplete="name"
                                    minLength={2}
                                    maxLength={50}
                                    required
                                />
                            </label>

                            <label>
                                Электронная почта

                                <input
                                    name="email"
                                    type="email"
                                    placeholder="example@mail.ru"
                                    autoComplete="email"
                                    required
                                />
                            </label>

                            <label>
                                Телефон

                                <input
                                    name="phone"
                                    type="tel"
                                    placeholder="+7 900 000-00-00"
                                    autoComplete="tel"
                                />
                            </label>

                            <button
                                className="btn"
                                type="submit"
                            >
                                Войти в кабинет →
                            </button>

                            <p className="muted account-note">
                                Учебный проект. Данные хранятся
                                только в браузере.
                                Настоящая авторизация не используется.
                            </p>

                        </form>

                    </div>

                </div>

            </section>
        );
    }

    return (
        <section className="container section page-top">

            <div className="account-banner">

                <div className="account-avatar">
                    {profile.name.charAt(0).toUpperCase()}
                </div>

                <div className="account-banner__info">

                    <span className="eyebrow">
                        ЛИЧНЫЙ КАБИНЕТ
                    </span>

                    <h1>Привет, {profile.name}!</h1>

                    <p>
                        Рады видеть вас в mini shop!
                    </p>

                </div>

                <button
                    className="btn btn--outline"
                    type="button"
                    onClick={handleLogout}
                >
                    Выйти
                </button>

            </div>

            <div className="account-stats">

                <article className="account-stat">

                    <span
                        className="account-stat__icon"
                        aria-hidden="true"
                    >
                        📦
                    </span>

                    <strong>{profileOrders.length}</strong>

                    <span>Заказов</span>

                </article>

                <Link
                    className="account-stat"
                    to="/favorites"
                >

                    <span
                        className="account-stat__icon"
                        aria-hidden="true"
                    >
                        ♡
                    </span>

                    <strong>{favorites.length}</strong>

                    <span>В избранном →</span>

                </Link>

                <article className="account-stat">

                    <span
                        className="account-stat__icon"
                        aria-hidden="true"
                    >
                        ₽
                    </span>

                    <strong>
                        {formatPrice(totalSpent)}
                    </strong>

                    <span>Сумма заказов</span>

                </article>

            </div>

            <div className="account-layout">

                <section className="account-panel">

                    <span className="eyebrow">
                        НАСТРОЙКИ
                    </span>

                    <h2>Личные данные</h2>

                    <form
                        className="account-form"
                        onSubmit={handleSubmit}
                    >

                        <label>
                            Ваше имя

                            <input
                                name="name"
                                defaultValue={profile.name}
                                autoComplete="name"
                                minLength={2}
                                maxLength={50}
                                required
                            />
                        </label>

                        <label>
                            Электронная почта

                            <input
                                name="email"
                                type="email"
                                defaultValue={profile.email}
                                readOnly
                            />
                        </label>

                        <label>
                            Телефон

                            <input
                                name="phone"
                                type="tel"
                                defaultValue={profile.phone}
                                autoComplete="tel"
                            />
                        </label>

                        <button
                            className="btn"
                            type="submit"
                        >
                            Сохранить изменения
                        </button>

                    </form>

                    <p className="muted account-note">
                        Электронная почта используется
                        для поиска ваших заказов.
                    </p>

                </section>

                <section className="account-panel">

                    <span className="eyebrow">
                        ВАШИ ПОКУПКИ
                    </span>

                    <h2>История заказов</h2>

                    {profileOrders.length === 0 ? (
                        <div className="account-empty">

                            <span aria-hidden="true">
                                📦
                            </span>

                            <h3>Заказов пока нет</h3>

                            <p className="muted">
                                Здесь появятся ваши покупки.
                            </p>

                            <Link
                                className="btn"
                                to="/catalog"
                            >
                                Перейти в каталог
                            </Link>

                        </div>
                    ) : (
                        <div className="account-orders">

                            {profileOrders.map(order => (
                                <article
                                    className="account-order"
                                    key={order.id}
                                >

                                    <div className="account-order__header">

                                        <div>

                                            <h3>
                                                Заказ №{order.number}
                                            </h3>

                                            <small className="muted">
                                                {new Date(
                                                    order.date
                                                ).toLocaleDateString('ru-RU')}
                                            </small>

                                        </div>

                                        <span className="order-status">
                                            {order.status}
                                        </span>

                                    </div>

                                    {order.items.map(item => (
                                        <div
                                            className="account-order__item"
                                            key={item.id}
                                        >

                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                loading="lazy"
                                            />

                                            <div>

                                                <strong>
                                                    {item.name}
                                                </strong>

                                                <p className="muted">
                                                    {item.quantity} шт.
                                                </p>

                                            </div>

                                            <strong>
                                                {formatPrice(
                                                    item.price *
                                                    item.quantity
                                                )}
                                            </strong>

                                        </div>
                                    ))}

                                    {order.discount > 0 && (
                                        <div className="account-order__discount">

                                            <div className="account-order__price-row">

                                                <span>
                                                    Стоимость товаров
                                                </span>

                                                <strong>
                                                    {formatPrice(
                                                        order.subtotal
                                                    )}
                                                </strong>

                                            </div>

                                            <div className="account-order__price-row">

                                                <span>
                                                    Промокод {order.promoCode}
                                                </span>

                                                <strong>
                                                    −{formatPrice(
                                                        order.discount
                                                    )}
                                                </strong>

                                            </div>

                                        </div>
                                    )}

                                    <div className="account-order__total">

                                        <span>Итого</span>

                                        <strong>
                                            {formatPrice(order.total)}
                                        </strong>

                                    </div>

                                </article>
                            ))}

                        </div>
                    )}

                </section>

            </div>

        </section>
    );
}