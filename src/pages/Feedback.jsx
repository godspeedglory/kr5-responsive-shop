import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';

const reasons = [
    {
        icon: '?',
        title: 'Вопрос о товаре',
        description: 'Уточните характеристики, стоимость или особенности понравившегося товара.'
    },
    {
        icon: '✦',
        title: 'Идеи и предложения',
        description: 'Расскажите, какие товары с миньонами вы хотели бы увидеть в каталоге.'
    },
    {
        icon: '♥',
        title: 'Ваши впечатления',
        description: 'Поделитесь мнением о сайте и помогите сделать mini shop удобнее.'
    }
];

export default function Feedback() {
    const { showToast } = useShop();

    function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const data = new FormData(form);

        const name = data.get('name').trim();
        const message = data.get('message').trim();

        if (name.length < 2 || message.length < 10) {
            showToast('Проверьте правильность заполнения полей');
            return;
        }

        form.reset();

        showToast('Спасибо! Демонстрационная форма успешно заполнена');
    }

    return (
        <>
            <section className="feedback-hero">

                <div className="container feedback-hero__inner">

                    <div>

                        <span className="eyebrow">
                            МЫ ВСЕГДА НА СВЯЗИ
                        </span>

                        <h1>Есть вопрос? Напишите нам!</h1>

                        <p>
                            Хотите узнать больше о товаре,
                            предложить идею или поделиться
                            впечатлениями? Мы рады вашим сообщениям!
                        </p>

                        <Link
                            className="btn"
                            to="/feedback#feedback-form-section"
                        >
                            Написать сообщение
                        </Link>

                    </div>

                    <div className="feedback-hero__art">

                        <img
                            src={`${import.meta.env.BASE_URL}images/minions-hero.png`}
                            alt="Весёлый миньон"
                            className="feedback-minion"
                        />

                        <span className="feedback-minion__caption">
                            Банана! Мы на связи!
                        </span>

                    </div>

                </div>

            </section>

            <section className="container section">

                <div className="section-head">

                    <div>

                        <span className="eyebrow">
                            ЧЕМ МЫ ПОМОЖЕМ
                        </span>

                        <h2>
                            По какому вопросу можно написать?
                        </h2>

                    </div>

                </div>

                <div className="feedback-reasons">

                    {reasons.map(reason => (
                        <article
                            className="feedback-reason"
                            key={reason.title}
                        >

                            <div
                                className="feedback-reason__icon"
                                aria-hidden="true"
                            >
                                {reason.icon}
                            </div>

                            <h3>{reason.title}</h3>

                            <p>{reason.description}</p>

                        </article>
                    ))}

                </div>

            </section>

            <section
                className="container section"
                id="feedback-form-section"
            >

                <div className="feedback-content">

                    <div className="feedback-content__info">

                        <span className="eyebrow">
                            НАПИШИТЕ НАМ
                        </span>

                        <h2>Форма обратной связи</h2>

                        <p>
                            Заполните несколько полей и расскажите,
                            что вас интересует.
                        </p>

                        <div className="feedback-tip">

                            <strong>Небольшая подсказка</strong>

                            <p>
                                Чем подробнее вы опишете свой вопрос,
                                тем проще будет понять ваше пожелание.
                            </p>

                        </div>

                        <p className="muted">
                            Все поля обязательны для заполнения.
                            Форма работает в демонстрационном режиме.
                        </p>

                    </div>

                    <div className="panel feedback-form-card">

                        <form
                            id="feedback-form"
                            onSubmit={handleSubmit}
                        >

                            <label>
                                Ваше имя

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Как к вам обращаться?"
                                    minLength={2}
                                    required
                                />
                            </label>

                            <label>
                                Электронная почта

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="example@mail.ru"
                                    required
                                />
                            </label>

                            <label>
                                Тема обращения

                                <select name="topic" required>

                                    <option value="">
                                        Выберите тему
                                    </option>

                                    <option>Вопрос о товаре</option>
                                    <option>Заказ</option>
                                    <option>Предложение</option>
                                    <option>Другое</option>

                                </select>
                            </label>

                            <label>
                                Ваше сообщение

                                <textarea
                                    name="message"
                                    rows={6}
                                    minLength={10}
                                    placeholder="Расскажите подробнее..."
                                    required
                                />
                            </label>

                            <label className="check">

                                <input
                                    type="checkbox"
                                    required
                                />

                                <span>
                                    Согласен(на) на обработку данных
                                    в рамках демонстрации
                                </span>

                            </label>

                            <button
                                className="btn"
                                type="submit"
                            >
                                Отправить сообщение
                            </button>

                        </form>

                    </div>

                </div>

            </section>
        </>
    );
}