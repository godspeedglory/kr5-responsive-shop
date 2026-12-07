import { useShop } from '../context/ShopContext.jsx';

export default function Toast() {
    const { toast } = useShop();

    return (
        <div
            className={`toast ${toast ? 'show' : ''}`}
            role="status"
            aria-live="polite"
            aria-atomic="true"
        >
            {toast}
        </div>
    );
}