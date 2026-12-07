import { useState } from 'react';
import { Link } from 'react-router-dom';

import { useShop } from '../context/ShopContext.jsx';
import { useAccount } from '../context/AccountContext.jsx';
import { formatPrice } from '../data/products.js';

import PromoCode from '../components/PromoCode.jsx';

export default function Cart() {
    const {
        cartItems,
        cartCount,
        cartTotal,
        changeQuantity,
        removeFromCart,
        clearCart,
        showToast,

        promoCode,
        promoResult,
        discount,
        finalTotal
    } = useShop();

    const {
        profile,
        createOrder
    } = useAccount();

    const [checkoutOpen, setCheckoutOpen] = useState(false);

    function handleCheckout(event) {
        event.preventDefault();

        if (!cartItems.length) return;

        const data = new FormData(event.currentTarget);

        const name = data.get('name').trim();

        if (name.length < 2) {
            showToast('Введите корректное имя');
            return;
        }

        const order = createOrder(
            cartItems,
            finalTotal,
            {
                name,
                email: data.get('email'),
                phone: data.get('phone')
            },
            {
                subtotal: cartTotal,
                discount,
                promoCode: promoResult?.valid
                    ? promoCode
                    : ''
            }
        );

        clearCart();
        setCheckoutOpen(false);

        showToast(
            `Заказ №${order.number} успешно оформлен!`
        );
    }

    function handleClear() {
        clearCart();
        setCheckoutOpen(false);

        showToast('Корзина очищена');
    }

    return (
        <section className="container section page-top">

            <span className="eyebrow">
                ВАШИ ПОКУПКИ
            </span>

            <h1>Корзина</h1>

            <p className="muted">
                Проверьте выбранные товары перед оформлением заказа.
            </p>

            {cartItems.length === 0 ? (
                <div className="empty-state cart-empty">

                    <div className="cart-empty__icon">
                        🛒
                    </div>

                    <h2>Ваша корзина пока пуста</h2>

                    <p>
                        Миньоны уже ждут вас в каталоге!
                    </p>

                    <div className="cart-empty__actions">

                        <Link className="btn" to="/catalog">
                            Перейти в каталог →
                        </Link>

                        <Link
                            className="btn btn--outline"
                            to="/account"
                        >
                            Мои заказы
                        </Link>

                    </div>

                </div>
            ) : (
                <div className="cart-layout">

                    <div className="cart-products">

                        <div className="cart-products__heading">

                            <h2>Ваши товары</h2>

                            <button
                                className="cart-clear"
                                type="button"
                                onClick={handleClear}
                            >
                                Очистить корзину
                            </button>

                        </div>

                        {cartItems.map(item => (
                            <article
                                className="cart-item"
                                key={item.id}
                            >

                                <img
                                    className="cart-item__image"
                                    src={item.image}
                                    alt={item.name}
                                    loading="lazy"
                                />

                                <div className="cart-item__info">

                                    <span className="eyebrow">
                                        {item.category}
                                    </span>

                                    <h3>{item.name}</h3>

                                    <p className="muted">
                                        {formatPrice(item.price)} / шт.
                                    </p>

                                    <div className="quantity-control">

                                        <button
                                            type="button"
                                            aria-label={`Уменьшить количество: ${item.name}`}
                                            onClick={() =>
                                                changeQuantity(item.id, -1)
                                            }
                                        >
                                            −
                                        </button>

                                        <span aria-live="polite">
                                            {item.quantity}
                                        </span>

                                        <button
                                            type="button"
                                            aria-label={`Увеличить количество: ${item.name}`}
                                            onClick={() =>
                                                changeQuantity(item.id, 1)
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                </div>

                                <div className="cart-item__end">

                                    <strong className="cart-item__price">
                                        {formatPrice(
                                            item.price * item.quantity
                                        )}
                                    </strong>

                                    <button
                                        className="cart-remove"
                                        type="button"
                                        aria-label={`Удалить ${item.name}`}
                                        onClick={() =>
                                            removeFromCart(item.id)
                                        }
                                    >
                                        Удалить
                                    </button>

                                </div>

                            </article>
                        ))}

                        <Link
                            className="btn btn--outline"
                            to="/catalog"
                        >
                            ← Продолжить покупки
                        </Link>

                    </div>

                    <aside className="cart-summary">

                        <span className="eyebrow">
                            ВАШ ЗАКАЗ
                        </span>

                        <h2>Итого</h2>

                        <div className="cart-summary__row">

                            <span>Количество товаров</span>

                            <strong>{cartCount}</strong>

                        </div>

                        <div className="cart-summary__row">

                            <span>Стоимость товаров</span>

                            <strong>
                                {formatPrice(cartTotal)}
                            </strong>

                        </div>

                        <PromoCode />

                        {discount > 0 && (
                            <div className="cart-summary__row cart-discount">

                                <span>
                                    Скидка {promoResult.percent}%
                                </span>

                                <strong>
                                    −{formatPrice(discount)}
                                </strong>

                            </div>
                        )}

                        <div
                            className="cart-summary__total"
                            aria-live="polite"
                        >

                            <span>К оплате</span>

                            <div className="cart-total-prices">

                                {discount > 0 && (
                                    <del>
                                        {formatPrice(cartTotal)}
                                    </del>
                                )}

                                <strong>
                                    {formatPrice(finalTotal)}
                                </strong>

                            </div>

                        </div>

                        {discount > 0 && (
                            <div className="cart-saving">
                                🎉 Вы экономите {formatPrice(discount)}!
                            </div>
                        )}

                        <button
                            className="btn cart-checkout-btn"
                            type="button"
                            aria-expanded={checkoutOpen}
                            onClick={() =>
                                setCheckoutOpen(previous => !previous)
                            }
                        >
                            {checkoutOpen
                                ? 'Скрыть форму'
                                : 'Оформить заказ →'}
                        </button>

                        <p className="muted cart-summary__note">
                            Учебный магазин. Реальная оплата
                            не производится.
                        </p>

                        {checkoutOpen && (
                            <form
                                className="cart-checkout-form"
                                onSubmit={handleCheckout}
                            >

                                <h3>Контактные данные</h3>

                                {!profile && (
                                    <p className="muted">

                                        <Link to="/account">
                                            Войдите в личный кабинет
                                        </Link>

                                        {' '}для автоматического
                                        заполнения данных.

                                    </p>
                                )}

                                <label>
                                    Ваше имя

                                    <input
                                        name="name"
                                        defaultValue={profile?.name || ''}
                                        autoComplete="name"
                                        minLength={2}
                                        required
                                    />
                                </label>

                                <label>
                                    Email

                                    <input
                                        type="email"
                                        name="email"
                                        defaultValue={profile?.email || ''}
                                        readOnly={Boolean(profile)}
                                        autoComplete="email"
                                        required
                                    />
                                </label>

                                <label>
                                    Телефон

                                    <input
                                        type="tel"
                                        name="phone"
                                        defaultValue={profile?.phone || ''}
                                        autoComplete="tel"
                                        placeholder="+7 900 000-00-00"
                                        required
                                    />
                                </label>

                                <label>
                                    Комментарий к заказу

                                    <textarea
                                        name="comment"
                                        rows={3}
                                    />
                                </label>

                                <label className="check">

                                    <input
                                        type="checkbox"
                                        required
                                    />

                                    <span>
                                        Согласен(на) на обработку данных
                                        в рамках демонстрации
                                    </span>

                                </label>

                                <button
                                    className="btn"
                                    type="submit"
                                >
                                    Подтвердить заказ
                                </button>

                            </form>
                        )}

                    </aside>

                </div>
            )}

        </section>
    );
}