import { Link } from 'react-router-dom';

const features = [
    {
        icon: '⌕',
        title: 'Искать товары',
        description: 'В каталоге можно найти товары по названию, выбрать категорию и отсортировать предложения по цене.',
        path: '/catalog',
        link: 'Открыть каталог'
    },
    {
        icon: '♡',
        title: 'Сохранять понравившееся',
        description: 'Добавляйте интересные товары в избранное, чтобы не потерять их и вернуться к выбору позже.',
        path: '/favorites',
        link: 'Моё избранное'
    },
    {
        icon: '★',
        title: 'Делиться впечатлениями',
        description: 'Читайте отзывы покупателей, оценивайте товары и оставляйте собственные комментарии.',
        path: '/reviews',
        link: 'Читать отзывы'
    }
];

const contacts = [
    {
        icon: '✉',
        title: 'Электронная почта',
        description: 'Для вопросов и предложений.'
    },
    {
        icon: '➤',
        title: 'Telegram',
        description: 'Для быстрого общения.'
    },
    {
        icon: 'VK',
        title: 'ВКонтакте',
        description: 'Для новостей и общения.'
    }
];

export default function About() {
    return (
        <>
            <section className="container section page-top about-intro">

                <span className="eyebrow">
                    ЗНАКОМСТВО С MINI SHOP
                </span>

                <h1>О проекте</h1>

                <p className="about-lead">
                    mini shop — небольшой интернет-магазин,
                    посвящённый любимым миньонам.
                    Здесь можно найти яркие подарки, милые аксессуары
                    и вещи, которые поднимают настроение.
                </p>

                <div className="about-highlight">

                    <div className="about-highlight__content">

                        <span className="eyebrow">
                            НАША ИДЕЯ
                        </span>

                        <h2>
                            Маленькие миньоны —
                            большое счастье.
                        </h2>

                        <p>
                            Мы собрали товары с узнаваемыми жёлтыми
                            героями в одном удобном каталоге.
                            Наша цель — сделать выбор подарка простым,
                            приятным и немного веселее.
                        </p>

                        <p>
                            Неважно, ищете ли вы мягкую игрушку,
                            кружку для утреннего кофе или необычный
                            аксессуар — у нас найдётся что-нибудь
                            интересное.
                        </p>

                        <Link className="btn" to="/catalog">
                            Перейти в каталог →
                        </Link>

                    </div>

                    <div className="about-highlight__image">

                        <img
                            src={`${import.meta.env.BASE_URL}images/minions-hero.png`}
                            alt="Миньон приветствует посетителей магазина"
                        />

                    </div>

                </div>

            </section>

            <section className="container section about-features">

                <div className="section-head">
                    <div>

                        <span className="eyebrow">
                            ВОЗМОЖНОСТИ САЙТА
                        </span>

                        <h2>Что можно делать</h2>

                    </div>
                </div>

                <div className="info-grid">

                    {features.map(feature => (
                        <article
                            className="panel about-feature-card"
                            key={feature.title}
                        >

                            <span
                                className="info-icon"
                                aria-hidden="true"
                            >
                                {feature.icon}
                            </span>

                            <h3>{feature.title}</h3>

                            <p>{feature.description}</p>

                            <Link
                                className="about-feature-link"
                                to={feature.path}
                            >
                                {feature.link} →
                            </Link>

                        </article>
                    ))}

                </div>

            </section>

            <section className="container section about-development">

                <div className="about-note">

                    <span className="eyebrow">
                        КАК СОЗДАВАЛСЯ САЙТ
                    </span>

                    <h2>Немного о разработке</h2>

                    <p>
                        mini shop — учебный проект по веб-разработке.
                        Первоначально сайт был создан с использованием
                        HTML, CSS и JavaScript, а затем перенесён на React.
                    </p>

                    <p>
                        Для навигации используется React Router,
                        для управления состоянием — React Hooks
                        и Context API, а для сборки проекта — Vite.
                    </p>

                    <p>
                        Избранное и добавленные отзывы сохраняются
                        в браузере с помощью LocalStorage.
                        Поэтому они остаются доступными
                        после обновления страницы.
                    </p>

                    <p>
                        Формы заказа и обратной связи работают
                        в демонстрационном режиме.
                        Реальные заказы и сообщения
                        на сервер не отправляются.
                    </p>

                </div>

            </section>

            <section
                className="container section about-contacts-section"
                id="contacts"
            >

                <div className="section-head">

                    <div>

                        <span className="eyebrow">
                            ЕСТЬ ВОПРОСЫ?
                        </span>

                        <h2>Контакты</h2>

                    </div>

                </div>

                <p className="muted about-contacts-description">
                    Если у вас появились вопросы или предложения,
                    воспользуйтесь формой обратной связи.
                    Контактные ссылки можно будет добавить позднее.
                </p>

                <div className="info-grid about-contacts">

                    {contacts.map(contact => (
                        <article
                            className="panel about-contact-card"
                            key={contact.title}
                        >

                            <span
                                className="info-icon"
                                aria-hidden="true"
                            >
                                {contact.icon}
                            </span>

                            <h3>{contact.title}</h3>

                            <p>{contact.description}</p>

                            <Link
                                className="about-feature-link"
                                to="/feedback"
                            >
                                Связаться →
                            </Link>

                        </article>
                    ))}

                </div>

            </section>
        </>
    );
}