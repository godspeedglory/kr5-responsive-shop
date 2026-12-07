import {
    createContext,
    useContext,
    useState,
    useEffect,
    useRef
} from 'react';

import { PRODUCTS } from '../data/products.js';

import {
    validatePromoCode
} from '../data/promoCodes.js';

const ShopContext = createContext(null);

const FAVORITES_KEY = 'mini-shop-favorites';
const CART_KEY = 'mini-shop-cart';
const PROMO_KEY = 'mini-shop-promo';

function readStorage(key, fallback = []) {
    try {
        return JSON.parse(
            localStorage.getItem(key)
        ) ?? fallback;
    } catch {
        return fallback;
    }
}

export function ShopProvider({ children }) {
    const [favorites, setFavorites] = useState(
        () => readStorage(FAVORITES_KEY)
    );

    const [cart, setCart] = useState(
        () => readStorage(CART_KEY)
    );

    const [promoCode, setPromoCode] = useState(
        () => readStorage(PROMO_KEY, '')
    );

    const [toast, setToast] = useState('');
    const [detailsProduct, setDetailsProduct] = useState(null);
    const [orderProduct, setOrderProduct] = useState(null);

    const toastTimer = useRef(null);

    useEffect(() => {
        localStorage.setItem(
            FAVORITES_KEY,
            JSON.stringify(favorites)
        );
    }, [favorites]);

    useEffect(() => {
        localStorage.setItem(
            CART_KEY,
            JSON.stringify(cart)
        );
    }, [cart]);

    useEffect(() => {
        localStorage.setItem(
            PROMO_KEY,
            JSON.stringify(promoCode)
        );
    }, [promoCode]);

    useEffect(() => {
        return () => clearTimeout(toastTimer.current);
    }, []);

    function showToast(message) {
        setToast(message);

        clearTimeout(toastTimer.current);

        toastTimer.current = setTimeout(() => {
            setToast('');
        }, 2800);
    }

    /* Избранное */

    function toggleFavorite(id) {
        const exists = favorites.includes(id);

        setFavorites(previous =>
            previous.includes(id)
                ? previous.filter(item => item !== id)
                : [...previous, id]
        );

        showToast(
            exists
                ? 'Товар удалён из избранного'
                : 'Товар добавлен в избранное'
        );
    }

    function isFavorite(id) {
        return favorites.includes(id);
    }

    /* Корзина */

    function addToCart(product) {
        if (product.price === null) {
            openOrder(product);
            return;
        }

        setCart(previous => {
            const existing = previous.find(
                item => item.id === product.id
            );

            if (existing) {
                return previous.map(item =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity: item.quantity + 1
                        }
                        : item
                );
            }

            return [
                ...previous,
                {
                    id: product.id,
                    quantity: 1
                }
            ];
        });

        showToast('Товар добавлен в корзину!');
    }

    function changeQuantity(id, amount) {
        setCart(previous =>
            previous
                .map(item =>
                    item.id === id
                        ? {
                            ...item,
                            quantity: item.quantity + amount
                        }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    }

    function removeFromCart(id) {
        setCart(previous =>
            previous.filter(item => item.id !== id)
        );

        showToast('Товар удалён из корзины');
    }

    function clearCart() {
        setCart([]);
        setPromoCode('');
    }

    const cartItems = cart
        .map(item => {
            const product = PRODUCTS.find(
                product => product.id === item.id
            );

            if (!product || product.price === null) {
                return null;
            }

            return {
                ...product,
                quantity: item.quantity
            };
        })
        .filter(Boolean);

    const cartCount = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const cartTotal = cartItems.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    /* Промокоды */

    const promoResult = promoCode
        ? validatePromoCode(promoCode, cartTotal)
        : null;

    const discount = promoResult?.valid
        ? promoResult.discount
        : 0;

    const finalTotal = Math.max(
        0,
        cartTotal - discount
    );

    useEffect(() => {
        if (cartCount === 0 && promoCode) {
            setPromoCode('');
        }
    }, [cartCount, promoCode]);

    function applyPromoCode(code) {
        const result = validatePromoCode(
            code,
            cartTotal
        );

        if (!result.valid) {
            return result;
        }

        setPromoCode(result.code);

        showToast(
            `Промокод применён! Скидка ${result.percent}%`
        );

        return result;
    }

    function removePromoCode() {
        setPromoCode('');
        showToast('Промокод удалён');
    }

    /* Модальные окна */

    function openDetails(product) {
        setOrderProduct(null);
        setDetailsProduct(product);
    }

    function openOrder(product) {
        setDetailsProduct(null);
        setOrderProduct(product);
    }

    function closeModal() {
        setDetailsProduct(null);
        setOrderProduct(null);
    }

    return (
        <ShopContext.Provider
            value={{
                favorites,
                toggleFavorite,
                isFavorite,

                cart,
                cartItems,
                cartCount,
                cartTotal,
                addToCart,
                changeQuantity,
                removeFromCart,
                clearCart,

                promoCode,
                promoResult,
                discount,
                finalTotal,
                applyPromoCode,
                removePromoCode,

                toast,
                showToast,

                detailsProduct,
                orderProduct,
                openDetails,
                openOrder,
                closeModal
            }}
        >
            {children}
        </ShopContext.Provider>
    );
}

export function useShop() {
    const context = useContext(ShopContext);

    if (!context) {
        throw new Error(
            'useShop должен использоваться внутри ShopProvider'
        );
    }

    return context;
}