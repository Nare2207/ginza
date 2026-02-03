import { NavLink } from 'react-router'
import './BookSection.css'

export const BookSection = () => {
    return(
        <section className="menu__book-section">
            <div className="container book-section__container">
                <h2 className="book-section__title section-title">Book a table</h2>
                <p className="book-section__text">Reserving a table beforehand means less waiting. Groups of 8 or more must reserve ahead of time.</p>
                <button className="book-section__btn page__btn">
                    <NavLink to={"/contact"}>Book now</NavLink>
                </button>
            </div>
        </section>
    )
}