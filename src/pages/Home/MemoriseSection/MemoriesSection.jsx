import { NavLink } from 'react-router'
import './MemoriesSection.css'

export const MemoriesSection = () => {
    return (
        <section className="memorise-section">
            <div className="container memories-section__container">
                <img className='memories-section__img' src="/images/memories-food.avif" alt="" />
                <div className="memories-section__content">
                    <h2 className="memories-section__content-title section-title">Memories made in food</h2>
                    <div className="text-btn-block">
                        <p className="memories-section__content-text">Our eclectic menu reflects the wide variety of influences and experiences that inform our approach to cooking. We don’t just serve dishes, we serve memories.  </p>
                        <button className='memories-section__content-btn page__btn'>
                            <NavLink to={"/about"}>Learn more</NavLink>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}