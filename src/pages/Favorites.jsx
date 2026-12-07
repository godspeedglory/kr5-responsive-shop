import { Link } from 'react-router-dom';

import ProductCard from '../components/ProductCard.jsx';
import { PRODUCTS } from '../data/products.js';
import { useShop } from '../context/ShopContext.jsx';

export default function Favorites() {
    const { favorites } = useShop();

    const favoriteProducts = PRODUCTS.filter(product =>
        favorites.includes(product.id)
    );

    return (
        <section className="container section page-top">

            <span className="eyebrow">
                ВАШ ВЫБОР
            </span>

            <h1>Избранное ♡</h1>

            <p className="muted">
                Товары, которые вы отметили сердечком,
                сохраняются в этом браузере.
            </p>

            {favoriteProducts.length > 0 ? (
                <div
                    className="product-grid"
                    id="favorites-grid"
                >
                    {favoriteProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            ) : (
                <div className="empty-state">

                    <h2>Здесь пока пусто</h2>

                    <p>
                        Добавьте понравившиеся товары из каталога.
                    </p>

                    <Link
                        className="btn"
                        to="/catalog"
                    >
                        Перейти в каталог
                    </Link>

                </div>
            )}

        </section>
    );
}