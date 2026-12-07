import { Routes, Route, Link } from 'react-router-dom';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import BackToTop from './components/BackToTop.jsx';
import Modal from './components/Modal.jsx';
import Toast from './components/Toast.jsx';
import Breadcrumbs from './components/Breadcrumbs.jsx';

import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import Favorites from './pages/Favorites.jsx';
import Reviews from './pages/Reviews.jsx';
import About from './pages/About.jsx';
import Feedback from './pages/Feedback.jsx';
import Cart from './pages/Cart.jsx';
import Account from './pages/Account.jsx';
import GiftGenerator from './pages/GiftGenerator.jsx';

function NotFound() {
    return (
        <section className="container section page-top">

            <span className="eyebrow">
                ОШИБКА 404
            </span>

            <h1>Страница не найдена</h1>

            <p className="muted">
                Кажется, миньоны потеряли эту страницу.
            </p>

            <Link className="btn" to="/">
                Вернуться на главную
            </Link>

        </section>
    );
}

export default function App() {
    return (
        <>
            <ScrollToTop />

            <Header />

            <main id="main-content" tabIndex={-1}>

                <Breadcrumbs />

                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route
                        path="/catalog"
                        element={<Catalog />}
                    />

                    <Route
                        path="/favorites"
                        element={<Favorites />}
                    />

                    <Route
                        path="/reviews"
                        element={<Reviews />}
                    />

                    <Route
                        path="/about"
                        element={<About />}
                    />

                    <Route
                        path="/feedback"
                        element={<Feedback />}
                    />

                    <Route
                        path="/cart"
                        element={<Cart />}
                    />

                    <Route
                        path="/account"
                        element={<Account />}
                    />

                    <Route
                        path="/gifts"
                        element={<GiftGenerator />}
                    />

                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Routes>

            </main>

            <Footer />
            <BackToTop />
            <Modal />
            <Toast />
        </>
    );
}