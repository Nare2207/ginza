import { NavLink } from 'react-router'
import './PopularSection.css'

export const PopularSection = ({ data }) => {
    return (
        <section className="popular-section">
            <div className="container popular-section__container">
                <h2 className="popular-section__title section-title">Popular dishes</h2>
                <div className="dishes-block card-block">
                    {
                        data.dishesBlock.map(dishes => (
                            <article className="dishes-block__item card-block__item">
                                <img className='dishes-block__item-img card-block__item-img' src={`/images/${dishes.image}`} alt="" />
                                <div className="dishes-block__item-content card-content">
                                    <div className="title-text-block">
                                        <h3 className="dishes-block__item-title card-title">{dishes.title}</h3>
                                        <p className="dishes-block__item-text card-text">{dishes.text}</p>
                                    </div>
                                    <span className="dishes-block__item-price card-price">{dishes.price}</span>
                                </div>
                            </article>
                        ))
                    }
                </div>
                <button className='popular-section__btn page__btn'>
                    <NavLink to={"/menu"}>See menu</NavLink>
                </button>
            </div>
        </section>
    )
}