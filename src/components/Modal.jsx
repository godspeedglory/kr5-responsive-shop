import { useEffect, useRef } from 'react';

import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../data/products.js';

export default function Modal() {
    const dialogRef = useRef(null);

    const {
        detailsProduct,
        orderProduct,
        closeModal,
        addToCart,
        showToast
    } = useShop();

    const product = detailsProduct || orderProduct;

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (product && !dialog.open) {
            dialog.showModal();
        }

        if (!product && dialog.open) {
            dialog.close();
        }
    }, [product]);

    function handleAdd() {
        addToCart(product);

        if (product.price !== null) {
            closeModal();
        }
    }

    function handleSubmit(event) {
        event.preventDefault();

        event.currentTarget.reset();

        closeModal();

        showToast('Демонстрационная заявка успешно оформлена!');
    }

    return (
        <dialog
            ref={dialogRef}
            className="modal"
            aria-labelledby="modal-title"
            onCancel={closeModal}
            onClick={event => {
                if (event.target === event.currentTarget) {
                    closeModal();
                }
            }}
        >
            {product && (
                <div className="react-modal-content">

                    <button
                        className="modal__close"
                        type="button"
                        aria-label="Закрыть"
                        onClick={closeModal}
                    >
                        ×
                    </button>

                    {detailsProduct && (
                        <>
                            <img
                                className="react-modal-image"
                                src={product.image}
                                alt={product.name}
                            />

                            <span className="eyebrow">
                                {product.category}
                            </span>

                            <h2 id="modal-title">
                                {product.name}
                            </h2>

                            <p>{product.description}</p>

                            <p>
                                <strong>
                                    {formatPrice(product.price)}
                                </strong>
                            </p>

                            <button
                                className="btn"
                                type="button"
                                onClick={handleAdd}
                            >
                                {product.price === null
                                    ? 'Заказать'
                                    : 'В корзину'}
                            </button>
                        </>
                    )}

                    {orderProduct && (
                        <>
                            <h2 id="modal-title">
                                Оформить заявку
                            </h2>

                            <p className="muted">
                                Демонстрационная форма учебного сайта.
                            </p>

                            <form
                                id="order-form"
                                onSubmit={handleSubmit}
                            >

                                <label>
                                    Товар

                                    <input
                                        name="product"
                                        value={product.name}
                                        readOnly
                                    />
                                </label>

                                <label>
                                    Ваше имя

                                    <input
                                        name="name"
                                        minLength={2}
                                        autoComplete="name"
                                        required
                                    />
                                </label>

                                <label>
                                    Email

                                    <input
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                    />
                                </label>

                                <label>
                                    Телефон

                                    <input
                                        name="phone"
                                        type="tel"
                                        autoComplete="tel"
                                        placeholder="+7 900 000-00-00"
                                        required
                                    />
                                </label>

                                <label>
                                    Комментарий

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

                                    Согласен(на) на обработку данных
                                    в рамках демонстрации

                                </label>

                                <button
                                    className="btn"
                                    type="submit"
                                >
                                    Отправить заявку
                                </button>

                            </form>
                        </>
                    )}

                </div>
            )}
        </dialog>
    );
}