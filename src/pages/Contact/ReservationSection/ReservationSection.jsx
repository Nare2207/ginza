
import './ReservationSection.css'

export const ReservationSection = ({ data }) => {
    return (
        <section className="reservation-section">
            <div className="container reservation-section__container">
                <div className="title-form-block">
                    <h2 className="block-title card-title">Make a reservation</h2>
                    <form action="#" className='reservation-section__form'>
                        {
                            data.formBlock.map(item => (
                                <div className='form__block'>
                                    <label htmlFor={item.for}>{item.label}</label>
                                    <input className='reservation' type={item.input} placeholder={item.placeholder} id={item.id} />
                                </div>
                            ))
                        }
                        <div className='form__block'>
                            <label htmlFor="textarea">Message*</label>
                            <textarea className='reservation' id="textarea" placeholder='Enter your messege'></textarea>
                        </div>
                        <button className='page__btn reservation-form__btn'>Submit</button>
                    </form>
                </div>
                <img src="/images/restorant.avif" alt="" className='reservation-section__image' />
            </div>
        </section>
    )
}