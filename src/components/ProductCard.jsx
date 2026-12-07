import { useState } from 'react';

import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../data/products.js';

export default function ProductCard({ product }) {
    const [imageError, setImageError] = useState(false);

    const {
        isFavorite,
        toggleFavorite,
        openDetails,
        addToCart
    } = useShop();

    const favorite = isFavorite(product.id);

    return (
        <article className="product-card">

            <div className="product-card__visual">

                {!imageError ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        onError={() => setImageError(true)}
                    />
                ) : (
                    <span
                        className="image-fallback"
                        role="img"
                        aria-label="Изображение товара недоступно"
                    >
                        🍌
                    </span>
                )}

                <button
                    className={`favorite-btn ${
                        favorite ? 'is-active' : ''
                    }`}
                    type="button"
                    aria-pressed={favorite}
                    aria-label={
                        favorite
                            ? `Удалить из избранного: ${product.name}`
                            : `Добавить в избранное: ${product.name}`
                    }
                    onClick={() => toggleFavorite(product.id)}
                >
                    {favorite ? '♥' : '♡'}
                </button>

            </div>

            <div className="product-card__body">

                <span className="eyebrow">
                    {product.category}
                </span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="product-card__bottom">

                    <strong>
                        {formatPrice(product.price)}
                    </strong>

                    <button
                        className="btn btn--small btn--outline"
                        type="button"
                        onClick={() => openDetails(product)}
                    >
                        Подробнее
                    </button>

                    <button
                        className="btn btn--small"
                        type="button"
                        onClick={() => addToCart(product)}
                    >
                        {product.price === null
                            ? 'Заказать'
                            : 'В корзину'}
                    </button>

                </div>

            </div>

        </article>
    );
}