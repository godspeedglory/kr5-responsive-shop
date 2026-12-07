export default function BackToTop() {
    function handleClick() {
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? 'instant' : 'smooth',
        });
    }

    return (
        <button
            className="to-top"
            type="button"
            aria-label="Наверх"
            onClick={handleClick}
        >
            ↑
        </button>
    );
}