import { NavLink } from 'react-router'
import './DrinksSection.css'

export const DrinksSection = ({ data }) => {
    return (
        <section className="drinks-section">
            <div className="container drinks-section__container">
                <h2 className="drinks-section__title section-title">Drinks</h2>
                <div className="section__card-block drinks__card-block">
                    {
                        data.drinksBlock.map(drinks => (
                            <NavLink to={"/contact"}>
                                <article className="card-block__item drinks-section__card section__card">
                                    <img src={`/images/${drinks.image}`} alt="" className="drinks-section__card-image card-block__item-img card__img" />
                                    <div className="card-content drinks-card__content">
                                        <div className="title-text-block">
                                            <h3 className="card-title drinks-card__title">{drinks.title}</h3>
                                            <p className="card-text drinks-card__text">{drinks.text}</p>
                                        </div>
                                        <span className="card-price drinks-card__price">{drinks.price}</span>
                                    </div>
                                </article>
                            </NavLink>

                        ))
                    }
                </div>
            </div>
        </section>
    )
}