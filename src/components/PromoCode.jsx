import { useState } from 'react';

import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../data/products.js';

export default function PromoCode() {
    const {
        promoCode,
        promoResult,
        discount,
        applyPromoCode,
        removePromoCode
    } = useShop();

    const [input, setInput] = useState('');
    const [error, setError] = useState('');

    function handleSubmit(event) {
        event.preventDefault();

        const result = applyPromoCode(input);

        if (!result.valid) {
            setError(result.message);
            return;
        }

        setError('');
        setInput('');
    }

    function handleRemove() {
        removePromoCode();
        setError('');
        setInput('');
    }

    return (
        <div className="promo-box">

            <div className="promo-box__heading">

                <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4Z" />
                    <path d="m9 15 6-6" />
                    <circle cx="9" cy="9" r="1" />
                    <circle cx="15" cy="15" r="1" />
                </svg>

                <h3>Есть промокод?</h3>

            </div>

            {!promoCode ? (
                <form
                    className="promo-form"
                    onSubmit={handleSubmit}
                >

                    <label
                        className="promo-label"
                        htmlFor="promo-input"
                    >
                        Введите промокод
                    </label>

                    <div className="promo-input-row">

                        <input
                            id="promo-input"
                            type="text"
                            placeholder="BANANA10"
                            value={input}
                            maxLength={30}
                            autoComplete="off"
                            aria-invalid={Boolean(error)}
                            aria-describedby={
                                error
                                    ? 'promo-error'
                                    : undefined
                            }
                            onChange={event => {
                                setInput(
                                    event.target.value.toUpperCase()
                                );

                                setError('');
                            }}
                        />

                        <button
                            className="btn btn--outline"
                            type="submit"
                        >
                            OK
                        </button>

                    </div>

                    {error && (
                        <p
                            id="promo-error"
                            className="promo-error"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}

                </form>
            ) : (
                <div
                    className={`promo-applied ${
                        promoResult?.valid
                            ? ''
                            : 'promo-applied--invalid'
                    }`}
                >

                    <div>

                        <strong>{promoCode}</strong>

                        <p role="status">
                            {promoResult?.valid
                                ? `Скидка ${promoResult.percent}% — ${
                                    formatPrice(discount)
                                }`
                                : promoResult?.message}
                        </p>

                    </div>

                    <button
                        className="promo-remove"
                        type="button"
                        onClick={handleRemove}
                        aria-label="Удалить промокод"
                    >
                        ×
                    </button>

                </div>
            )}

            {!promoCode && (
                <div className="promo-hint">

                    <span aria-hidden="true">🍌</span>

                    <div>

                        <strong>Банановый бонус!</strong>

                        <p>
                            Получите скидку 10% на заказ.
                        </p>

                        <button
                            className="promo-hint__code"
                            type="button"
                            onClick={() => {
                                setInput('BANANA10');
                                setError('');
                            }}
                        >
                            BANANA10
                        </button>

                    </div>

                </div>
            )}

        </div>
    );
}