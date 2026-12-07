export const PROMO_CODES = {
    BANANA10: {
        percent: 10,
        minTotal: 0,
        description: 'Скидка 10% на любой заказ'
    },

    MINION15: {
        percent: 15,
        minTotal: 1500,
        description: 'Скидка 15% от 1 500 ₽'
    },

    GIFT20: {
        percent: 20,
        minTotal: 3000,
        description: 'Скидка 20% от 3 000 ₽'
    }
};

export function normalizePromoCode(code) {
    return code.trim().toUpperCase();
}

export function validatePromoCode(code, total) {
    const normalized = normalizePromoCode(code);

    if (!normalized) {
        return {
            valid: false,
            message: 'Введите промокод'
        };
    }

    if (!Object.hasOwn(PROMO_CODES, normalized)) {
        return {
            valid: false,
            message: 'Промокод не найден'
        };
    }

    const promo = PROMO_CODES[normalized];

    if (total < promo.minTotal) {
        return {
            valid: false,
            message: `Минимальная сумма заказа: ${
                promo.minTotal.toLocaleString('ru-RU')
            } ₽`
        };
    }

    return {
        valid: true,
        code: normalized,
        percent: promo.percent,
        discount: Math.round(
            total * promo.percent / 100
        )
    };
}