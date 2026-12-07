import { useState, useMemo } from 'react';

import ProductCard from '../components/ProductCard.jsx';

import {
    PRODUCTS,
    CATEGORIES
} from '../data/products.js';

export default function Catalog() {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('default');

    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();

        const result = PRODUCTS.filter(product => {
            const matchesSearch = product.name
                .toLowerCase()
                .includes(query);

            const matchesCategory =
                category === 'all' ||
                product.category === category;

            return matchesSearch && matchesCategory;
        });

        if (sort === 'price-asc') {
            result.sort((a, b) => {
                if (a.price === null) return b.price === null ? 0 : 1;
                if (b.price === null) return -1;

                return a.price - b.price;
            });
        }

        if (sort === 'price-desc') {
            result.sort((a, b) => {
                if (a.price === null) return b.price === null ? 0 : 1;
                if (b.price === null) return -1;

                return b.price - a.price;
            });
        }

        if (sort === 'name') {
            result.sort((a, b) =>
                a.name.localeCompare(b.name, 'ru')
            );
        }

        return result;
    }, [search, category, sort]);

    function resetFilters() {
        setSearch('');
        setCategory('all');
        setSort('default');
    }

    return (
        <section className="container section page-top">

            <span className="eyebrow">MINI SHOP</span>

            <h1>Каталог товаров</h1>

            <p className="muted">
                Выбирайте подарки и аксессуары с любимыми миньонами.
                Используйте поиск и фильтры, чтобы найти подходящий товар.
            </p>

            <div className="catalog-layout">

                <aside className="catalog-sidebar">

                    <div className="catalog-sidebar__heading">

                        <span className="eyebrow">
                            НАСТРОЙКИ
                        </span>

                        <h2>Фильтры</h2>

                        <p className="muted">
                            Найдите то, что вам понравится.
                        </p>

                    </div>

                    <div className="catalog-tools">

                        <label className="search-field">

                            <span>Поиск</span>

                            <input
                                type="search"
                                id="search"
                                placeholder="Название товара"
                                value={search}
                                onChange={event =>
                                    setSearch(event.target.value)
                                }
                            />

                        </label>

                        <label>

                            <span>Категория</span>

                            <select
                                id="category"
                                value={category}
                                onChange={event =>
                                    setCategory(event.target.value)
                                }
                            >
                                <option value="all">
                                    Все категории
                                </option>

                                {CATEGORIES.map(item => (
                                    <option
                                        key={item}
                                        value={item}
                                    >
                                        {item}
                                    </option>
                                ))}
                            </select>

                        </label>

                        <label>

                            <span>Сортировка</span>

                            <select
                                id="sort"
                                value={sort}
                                onChange={event =>
                                    setSort(event.target.value)
                                }
                            >
                                <option value="default">
                                    По умолчанию
                                </option>

                                <option value="price-asc">
                                    Сначала дешевле
                                </option>

                                <option value="price-desc">
                                    Сначала дороже
                                </option>

                                <option value="name">
                                    По названию
                                </option>
                            </select>

                        </label>

                    </div>

                    <button
                        className="btn btn--outline"
                        type="button"
                        onClick={resetFilters}
                    >
                        Сбросить фильтры
                    </button>

                </aside>

                <div className="catalog-results">

                    <div className="catalog-results__heading">

                        <h2>Все товары</h2>

                        <p
                            className="muted"
                            aria-live="polite"
                        >
                            Найдено товаров: {filteredProducts.length}
                        </p>

                    </div>

                    {filteredProducts.length > 0 ? (
                        <div
                            className="product-grid"
                            id="catalog-grid"
                        >
                            {filteredProducts.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">

                            <h2>Ничего не найдено</h2>

                            <p>
                                Попробуйте изменить параметры поиска.
                            </p>

                            <button
                                className="btn"
                                type="button"
                                onClick={resetFilters}
                            >
                                Сбросить фильтры
                            </button>

                        </div>
                    )}

                </div>

            </div>

        </section>
    );
}