import { useState, useEffect } from 'react';

import { PRODUCTS } from '../data/products.js';
import { DEFAULT_REVIEWS } from '../data/reviews.js';
import { useShop } from '../context/ShopContext.jsx';

const REVIEWS_KEY = 'mini-shop-reviews';

function readReviews() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(REVIEWS_KEY)
        );

        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

export default function Reviews() {
    const { showToast } = useShop();

    const [reviews, setReviews] = useState(readReviews);

    useEffect(() => {
        localStorage.setItem(
            REVIEWS_KEY,
            JSON.stringify(reviews)
        );
    }, [reviews]);

    const allReviews = [
        ...reviews,
        ...DEFAULT_REVIEWS
    ];

    function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const data = new FormData(form);

        const name = data.get('name').trim();
        const message = data.get('message').trim();

        if (name.length < 2 || message.length < 5) {
            showToast('Проверьте правильность заполнения полей');
            return;
        }

        const review = {
            id: crypto.randomUUID(),
            name,
            product: data.get('product'),
            rating: Number(data.get('rating')),
            message,
            date: new Date().toLocaleDateString('ru-RU')
        };

        setReviews(previous => [
            review,
            ...previous
        ]);

        form.reset();

        showToast('Спасибо! Ваш отзыв опубликован');
    }

    return (
        <section className="container section page-top reviews-page">

            <div className="reviews-intro">

                <span className="eyebrow">
                    ВАШИ ВПЕЧАТЛЕНИЯ
                </span>

                <h1>Отзывы покупателей</h1>

                <p className="muted">
                    Нам важно ваше мнение! Читайте впечатления
                    покупателей и делитесь своими.
                </p>

            </div>

            <div className="review-layout">

                <section
                    className="reviews-column"
                    aria-labelledby="reviews-heading"
                >

                    <div className="reviews-column__heading">

                        <div>
                            <span className="eyebrow">
                                МНЕНИЯ ПОКУПАТЕЛЕЙ
                            </span>

                            <h2 id="reviews-heading">
                                Что говорят о нас
                            </h2>
                        </div>

                        <span
                            className="reviews-heading-icon"
                            aria-hidden="true"
                        >
                            ★
                        </span>

                    </div>

                    <p className="muted reviews-column__description">
                        Здесь собраны отзывы о товарах mini shop.
                        Ваш отзыв появится здесь сразу после публикации.
                    </p>

                    <div
                        className="review-list"
                        id="review-list"
                        aria-live="polite"
                    >

                        {allReviews.map((review, index) => {
                            const rating = Math.max(
                                1,
                                Math.min(
                                    5,
                                    Math.round(Number(review.rating) || 1)
                                )
                            );

                            return (
                                <article
                                    className="review-item"
                                    key={review.id || `default-${index}`}
                                >

                                    <strong>{review.name}</strong>

                                    <div
                                        className="stars"
                                        aria-label={`Оценка ${rating} из 5`}
                                    >
                                        {'★'.repeat(rating)}
                                        {'☆'.repeat(5 - rating)}
                                    </div>

                                    <p className="muted">
                                        {review.product}
                                    </p>

                                    <p>{review.message}</p>

                                    <small className="muted">
                                        {review.date}
                                    </small>

                                </article>
                            );
                        })}

                    </div>

                </section>

                <aside className="review-form-column">

                    <div className="panel review-form-panel">

                        <div className="review-form-panel__heading">

                            <span className="eyebrow">
                                ПОДЕЛИТЕСЬ ВПЕЧАТЛЕНИЯМИ
                            </span>

                            <h2>Оставить отзыв</h2>

                            <p className="muted">
                                Расскажите, какой товар вам понравился
                                и что вы о нём думаете.
                            </p>

                        </div>

                        <form
                            id="review-form"
                            onSubmit={handleSubmit}
                        >

                            <label>
                                Ваше имя

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Например, Анна"
                                    minLength={2}
                                    maxLength={50}
                                    required
                                />
                            </label>

                            <label>
                                Выберите товар

                                <select name="product" required>

                                    <option value="">
                                        Выберите товар
                                    </option>

                                    {PRODUCTS.map(product => (
                                        <option
                                            key={product.id}
                                            value={product.name}
                                        >
                                            {product.name}
                                        </option>
                                    ))}

                                </select>
                            </label>

                            <label>
                                Ваша оценка

                                <select
                                    name="rating"
                                    defaultValue="5"
                                    required
                                >
                                    <option value="5">
                                        ★★★★★ — Отлично
                                    </option>

                                    <option value="4">
                                        ★★★★☆ — Хорошо
                                    </option>

                                    <option value="3">
                                        ★★★☆☆ — Нормально
                                    </option>

                                    <option value="2">
                                        ★★☆☆☆ — Не очень
                                    </option>

                                    <option value="1">
                                        ★☆☆☆☆ — Плохо
                                    </option>

                                </select>
                            </label>

                            <label>
                                Ваш отзыв

                                <textarea
                                    name="message"
                                    rows={6}
                                    minLength={5}
                                    maxLength={1000}
                                    placeholder="Поделитесь своими впечатлениями о товаре..."
                                    required
                                />
                            </label>

                            <button
                                className="btn review-submit"
                                type="submit"
                            >
                                Опубликовать отзыв
                            </button>

                            <p className="review-form-note">
                                Отзывы сохраняются в этом браузере.
                            </p>

                        </form>

                    </div>

                </aside>

            </div>

        </section>
    );
}