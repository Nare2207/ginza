import { NavLink } from 'react-router'
import './BowlsSection.css'

export const BowlsSection = ({ data }) => {
    return (
        <section className="bowls-section">
            <div className="container bolws-section__container">
                <h2 className="bowl-section__title section-title">Bowls</h2>
                <div className="section__card-block bowl__card-block">
                    {
                        data.bowlsBlock.map(bowls => (
                            <NavLink to={"/contact"}>
                                <article className="card-block__item bowl-section__card section__card">
                                    <img src={`/images/${bowls.image}`} alt="" className="bowl-section__card-image card-block__item-img card__img" />
                                    <div className="card-content bowl-card__content">
                                        <div className="title-text-block">
                                            <h3 className="card-title bowl-card__title">{bowls.title}</h3>
                                            <p className="card-text bowl-card__text">{bowls.text}</p>
                                        </div>
                                        <span className="card-price bowl-card__price">{bowls.price}</span>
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