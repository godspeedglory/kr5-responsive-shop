import {
    createContext,
    useContext,
    useState,
    useEffect,
    useRef
} from 'react';

const ShopContext = createContext(null);

const FAVORITES_KEY = 'mini-shop-favorites';

function readStorage(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key));

        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

export function ShopProvider({ children }) {
    const [favorites, setFavorites] = useState(
        () => readStorage(FAVORITES_KEY)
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
        return () => clearTimeout(toastTimer.current);
    }, []);

    function showToast(message) {
        setToast(message);

        clearTimeout(toastTimer.current);

        toastTimer.current = setTimeout(() => {
            setToast('');
        }, 2800);
    }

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