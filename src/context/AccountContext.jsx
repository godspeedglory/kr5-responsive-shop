import {
    createContext,
    useContext,
    useState,
    useEffect
} from 'react';

const AccountContext = createContext(null);

const PROFILE_KEY = 'mini-shop-profile';
const ORDERS_KEY = 'mini-shop-orders';

function readStorage(key, fallback) {
    try {
        return JSON.parse(
            localStorage.getItem(key)
        ) ?? fallback;
    } catch {
        return fallback;
    }
}

export function AccountProvider({ children }) {
    const [profile, setProfile] = useState(
        () => readStorage(PROFILE_KEY, null)
    );

    const [orders, setOrders] = useState(
        () => readStorage(ORDERS_KEY, [])
    );

    useEffect(() => {
        localStorage.setItem(
            PROFILE_KEY,
            JSON.stringify(profile)
        );
    }, [profile]);

    useEffect(() => {
        localStorage.setItem(
            ORDERS_KEY,
            JSON.stringify(orders)
        );
    }, [orders]);

    function saveProfile(data) {
        setProfile({
            name: data.name.trim(),
            email: data.email.trim().toLowerCase(),
            phone: data.phone.trim()
        });
    }

    function logout() {
        setProfile(null);
    }

    function createOrder(
        items,
        total,
        customer,
        pricing = {}
    ) {
        const order = {
            id: crypto.randomUUID(),

            number: Date.now()
                .toString()
                .slice(-8),

            date: new Date().toISOString(),

            status: 'Оформлен',

            customerEmail: customer.email
                .trim()
                .toLowerCase(),

            subtotal: pricing.subtotal ?? total,

            discount: pricing.discount ?? 0,

            promoCode: pricing.promoCode ?? '',

            total,

            items: items.map(item => ({
                id: item.id,
                name: item.name,
                image: item.image,
                price: item.price,
                quantity: item.quantity
            }))
        };

        setOrders(previous => [
            order,
            ...previous
        ]);

        return order;
    }

    const profileOrders = profile
        ? orders.filter(
            order => order.customerEmail === profile.email
        )
        : [];

    const totalSpent = profileOrders.reduce(
        (sum, order) => sum + order.total,
        0
    );

    return (
        <AccountContext.Provider
            value={{
                profile,
                saveProfile,
                logout,
                createOrder,
                profileOrders,
                totalSpent
            }}
        >
            {children}
        </AccountContext.Provider>
    );
}

export function useAccount() {
    const context = useContext(AccountContext);

    if (!context) {
        throw new Error(
            'useAccount должен использоваться внутри AccountProvider'
        );
    }

    return context;
}