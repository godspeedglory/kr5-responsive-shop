import { Link } from 'react-router-dom';

import ProductCard from '../components/ProductCard.jsx';
import HomeReviews from '../components/HomeReviews.jsx';

import { PRODUCTS } from '../data/products.js';

export default function Home() {
    const popularProducts = PRODUCTS.slice(0, 3);

    return (
        <>
            <section className="hero">

                <div className="container hero__grid">

                    <div className="hero__content">

                        <span className="eyebrow">
                            ВСЁ ДЛЯ ФАНАТОВ МИНЬОНОВ
                        </span>

                        <h1>
                            Немного жёлтого.{' '}
                            <em>Много радости.</em>
                        </h1>

                        <p>
                            Забавные подарки, уютные мелочи и любимые
                            миньоны — в одном месте. Выбирайте товары,
                            которые дарят улыбки каждый день!
                        </p>

                        <div className="hero__actions">

                            <Link
                                className="btn"
                                to="/catalog"
                            >
                                Смотреть каталог →
                            </Link>

                            <Link
                                className="btn btn--outline"
                                to="/#popular"
                            >
                                Популярное
                            </Link>

                        </div>

                    </div>

                    <div className="hero__art">

                        <img
                            className="hero__photo"
                            src={`${import.meta.env.BASE_URL}images/minions-hero.png`}
                            alt="Миньон"
                        />

                    </div>

                </div>

            </section>

            <section
                className="container section"
                id="popular"
            >

                <div className="section-head">

                    <div>

                        <span className="eyebrow">
                            НАШИ ХИТЫ
                        </span>

                        <h2>Популярные товары</h2>

                    </div>

                    <Link
                        className="text-link"
                        to="/catalog"
                    >
                        Весь каталог →
                    </Link>

                </div>

                <div className="product-grid">

                    {popularProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>

            </section>

            <section className="container section">

                <div className="react-home-promo">

                    <div>

                        <span className="eyebrow">
                            НОВАЯ ВОЗМОЖНОСТЬ
                        </span>

                        <h2>
                            Подарите немного счастья!
                        </h2>

                        <p>
                            Не знаете, что выбрать?
                            Укажите получателя подарка,
                            бюджет и любимую категорию.
                            Наши миньоны подберут подходящий вариант!
                        </p>

                        <Link
                            className="btn"
                            to="/gifts"
                        >
                            🎁 Подобрать подарок →
                        </Link>

                    </div>

                    <img
                        src={`${import.meta.env.BASE_URL}images/minions-hero.png`}
                        alt="Весёлый миньон"
                        loading="lazy"
                    />

                </div>

            </section>

            <HomeReviews />

        </>
    );
}