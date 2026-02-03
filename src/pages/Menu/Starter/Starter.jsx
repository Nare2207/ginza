import { NavLink } from 'react-router'
import './Starter.css'

export const Starter = ({ data }) => {
    return (
        <section className="starter-section">
            <div className="container starter-section__container">
                <h2 className="starter-section__title section-title">Starters</h2>
                <div className="starter-section__block card-block">
                    {
                        data.starterBlock.map(card => (
                            <NavLink to={"/contact"}>
                                <article className="starter-section__card card-block__item section__card">
                                    <img className='starter-section__card-img card-block__item-img' src={`/images/${card.food}`} alt="" />
                                    <div className="starter-section__card-content  card-content">
                                        <div className="title-text-block">
                                            <h3 className="starter-section__card-title card-title">{card.title}</h3>
                                            <p className="starter-section__card-text card-text">{card.text}</p>
                                        </div>
                                        <span className="starter-section__card-price card-price">{card.price}</span>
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