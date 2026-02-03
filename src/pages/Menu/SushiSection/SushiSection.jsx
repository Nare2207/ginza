import { NavLink } from 'react-router'
import './SushiSection.css'
import { BsBank } from 'react-icons/bs'

export const SushiSection = ({ data }) => {
    return (
        <section className="sushi-section">
            <div className="container sushi-section__container">
                <h2 className="sushi-section__title section-title">Sushi</h2>
                <div className="section__card-block bowl__card-block">
                    {
                        data.sushiBlock.map(sushi => (
                            <NavLink to={"/contact"}>
                                <article className="card-block__item sushi-section__card section__card">
                                    <img src={`/images/${sushi.image}`} alt="" className="sushi-section__card-image card-block__item-img card__img" />
                                    <div className="card-content sushi-card__content">
                                        <div className="title-text-block">
                                            <h3 className="card-title sushi-card__title">{sushi.title}</h3>
                                            <p className="card-text sushi-card__text">{sushi.text}</p>
                                        </div>
                                        <span className="card-price sushi-card__price">{sushi.price}</span>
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