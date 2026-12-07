import { Link } from 'react-router-dom';
import { DEFAULT_REVIEWS } from '../data/reviews.js';

export default function HomeReviews() {
    return (
        <section className="container section home-reviews">

            <div className="section-head">

                <div>

                    <span className="eyebrow">
                        МНЕНИЯ ПОКУПАТЕЛЕЙ
                    </span>

                    <h2>Что говорят о нас</h2>

                </div>

                <Link
                    className="text-link"
                    to="/reviews"
                >
                    Все отзывы →
                </Link>

            </div>

            <div
                className="home-reviews-grid"
                id="home-reviews-list"
            >

                {DEFAULT_REVIEWS.slice(0, 3).map(review => (
                    <article
                        className="home-review-card"
                        key={review.name}
                    >

                        <div
                            className="home-review-card__stars"
                            aria-label={`Оценка ${review.rating} из 5`}
                        >
                            {'★'.repeat(review.rating)}
                            {'☆'.repeat(5 - review.rating)}
                        </div>

                        <p>«{review.message}»</p>

                        <strong>{review.name}</strong>

                        <p className="muted">
                            {review.product}
                        </p>

                    </article>
                ))}

            </div>

        </section>
    );
}