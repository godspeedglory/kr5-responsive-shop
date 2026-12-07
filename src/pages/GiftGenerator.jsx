import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

import ProductCard from '../components/ProductCard.jsx';

import {
    PRODUCTS,
    CATEGORIES,
    formatPrice
} from '../data/products.js';

import {
    RECIPIENTS,
    GIFT_PREFERENCES
} from '../data/giftPreferences.js';

export default function GiftGenerator() {
    const [recipient, setRecipient] = useState('friend');
    const [budget, setBudget] = useState(2000);
    const [category, setCategory] = useState('all');

    const [selectedGift, setSelectedGift] = useState(null);
    const [generated, setGenerated] = useState(false);

    const suitableProducts = useMemo(() => {
        const preferences = GIFT_PREFERENCES[recipient];

        return PRODUCTS.filter(product => {
            const matchesRecipient =
                preferences.includes(product.id);

            const matchesBudget =
                product.price !== null &&
                product.price <= budget;

            const matchesCategory =
                category === 'all' ||
                product.category === category;

            return (
                matchesRecipient &&
                matchesBudget &&
                matchesCategory
            );
        });
    }, [recipient, budget, category]);

    function resetResult() {
        setSelectedGift(null);
        setGenerated(false);
    }

    function generateGift(event) {
        event.preventDefault();

        setGenerated(true);

        if (!suitableProducts.length) {
            setSelectedGift(null);
            return;
        }

        const alternatives = suitableProducts.filter(
            product => product.id !== selectedGift?.id
        );

        const available = alternatives.length
            ? alternatives
            : suitableProducts;

        const randomIndex = Math.floor(
            Math.random() * available.length
        );

        setSelectedGift(available[randomIndex]);
    }

    function resetFilters() {
        setRecipient('friend');
        setBudget(2000);
        setCategory('all');
        resetResult();
    }

    return (
        <section className="container section page-top">

            <div className="gift-banner">

                <div>

                    <span className="eyebrow">
                        БАНАНОВАЯ МАГИЯ
                    </span>

                    <h1>
                        Генератор подарков
                    </h1>

                    <p>
                        Не знаете, что подарить?
                        Наши миньоны помогут найти
                        подходящий подарок для любого случая!
                    </p>

                    <span className="gift-banner__tag">
                        ✨ Всего три простых шага
                    </span>

                </div>

                <img
                    src={`${import.meta.env.BASE_URL}images/minions-hero.png`}
                    alt="Миньон помогает выбрать подарок"
                />

            </div>

            <div className="gift-layout">

                <form
                    className="gift-panel gift-form"
                    onSubmit={generateGift}
                >

                    <div className="gift-step">

                        <div className="gift-step__heading">

                            <span className="gift-step__number">
                                1
                            </span>

                            <h2>Кому выбираем подарок?</h2>

                        </div>

                        <div
                            className="gift-recipients"
                            role="group"
                            aria-label="Получатель подарка"
                        >

                            {RECIPIENTS.map(item => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={`gift-recipient ${
                                        recipient === item.id
                                            ? 'is-selected'
                                            : ''
                                    }`}
                                    aria-pressed={
                                        recipient === item.id
                                    }
                                    onClick={() => {
                                        setRecipient(item.id);
                                        resetResult();
                                    }}
                                >

                                    <span
                                        className="gift-recipient__icon"
                                        aria-hidden="true"
                                    >
                                        {item.icon}
                                    </span>

                                    <strong>{item.title}</strong>

                                    <small>
                                        {item.description}
                                    </small>

                                </button>
                            ))}

                        </div>

                    </div>

                    <div className="gift-step">

                        <div className="gift-step__heading">

                            <span className="gift-step__number">
                                2
                            </span>

                            <h2>Ваш бюджет</h2>

                        </div>

                        <div className="gift-budget">

                            <label htmlFor="gift-budget">
                                Максимальная стоимость
                            </label>

                            <strong>
                                {formatPrice(budget)}
                            </strong>

                        </div>

                        <input
                            id="gift-budget"
                            className="gift-range"
                            type="range"
                            min="300"
                            max="4000"
                            step="100"
                            value={budget}
                            aria-valuetext={formatPrice(budget)}
                            onChange={event => {
                                setBudget(
                                    Number(event.target.value)
                                );
                                resetResult();
                            }}
                        />

                        <div className="gift-range-labels">
                            <span>300 ₽</span>
                            <span>4 000 ₽</span>
                        </div>

                    </div>

                    <div className="gift-step">

                        <div className="gift-step__heading">

                            <span className="gift-step__number">
                                3
                            </span>

                            <h2>Категория подарка</h2>

                        </div>

                        <div
                            className="gift-categories"
                            role="group"
                            aria-label="Категория подарка"
                        >

                            {['all', ...CATEGORIES].map(item => (
                                <button
                                    key={item}
                                    type="button"
                                    className={`gift-category ${
                                        category === item
                                            ? 'is-selected'
                                            : ''
                                    }`}
                                    aria-pressed={
                                        category === item
                                    }
                                    onClick={() => {
                                        setCategory(item);
                                        resetResult();
                                    }}
                                >
                                    {item === 'all'
                                        ? 'Любая категория'
                                        : item}
                                </button>
                            ))}

                        </div>

                    </div>

                    <div className="gift-form__actions">

                        <button
                            className="btn"
                            type="submit"
                        >
                            🎁 Подобрать подарок
                        </button>

                        <button
                            className="btn btn--outline"
                            type="button"
                            onClick={resetFilters}
                        >
                            Сбросить
                        </button>

                    </div>

                    <p
                        className="muted gift-match-count"
                        aria-live="polite"
                    >
                        Подходящих товаров:
                        {' '}{suitableProducts.length}
                    </p>

                </form>

                <section
                    className="gift-panel gift-result"
                    aria-labelledby="gift-result-title"
                >

                    <span className="eyebrow">
                        РЕКОМЕНДАЦИЯ МИНЬОНОВ
                    </span>

                    <h2 id="gift-result-title">
                        Ваш идеальный подарок
                    </h2>

                    {!generated && (
                        <div className="gift-placeholder">

                            <span
                                className="gift-placeholder__icon"
                                aria-hidden="true"
                            >
                                🎁
                            </span>

                            <h3>Здесь будет ваш подарок!</h3>

                            <p className="muted">
                                Выберите параметры и нажмите
                                кнопку подбора подарка.
                            </p>

                        </div>
                    )}

                    {generated && !selectedGift && (
                        <div
                            className="gift-placeholder"
                            role="status"
                        >

                            <span
                                className="gift-placeholder__icon"
                                aria-hidden="true"
                            >
                                🍌
                            </span>

                            <h3>Подарок пока не найден</h3>

                            <p className="muted">
                                Попробуйте увеличить бюджет
                                или выбрать другую категорию.
                            </p>

                            <button
                                className="btn btn--outline"
                                type="button"
                                onClick={resetFilters}
                            >
                                Сбросить параметры
                            </button>

                        </div>
                    )}

                    {selectedGift && (
                        <div className="gift-result__content">

                            <div
                                className="gift-success"
                                role="status"
                            >
                                ✨ Миньоны нашли подходящий подарок!
                            </div>

                            <ProductCard
                                key={selectedGift.id}
                                product={selectedGift}
                            />

                            <div className="gift-saving">

                                <span>
                                    Остаток вашего бюджета
                                </span>

                                <strong>
                                    {formatPrice(
                                        budget - selectedGift.price
                                    )}
                                </strong>

                            </div>

                            {suitableProducts.length > 1 ? (
                                <button
                                    className="btn btn--outline"
                                    type="button"
                                    onClick={generateGift}
                                >
                                    ↻ Подобрать другой подарок
                                </button>
                            ) : (
                                <p className="muted">
                                    Это единственный товар,
                                    подходящий под выбранные параметры.
                                </p>
                            )}

                            <Link
                                className="text-link"
                                to="/catalog"
                            >
                                Посмотреть весь каталог →
                            </Link>

                        </div>
                    )}

                </section>

            </div>

        </section>
    );
}