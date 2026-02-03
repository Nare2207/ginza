import './MapSection.css'

export const MapSection  = () => {
    return(
        <section className="map-section">
            <div className="container map-section__container">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d39834.90979296714!2d44.49611813366291!3d40.14453326487713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x406abb4fe6f2037d%3A0x9a2d0d9145261c4c!2sGinza%20Yerevan!5e0!3m2!1sru!2sam!4v1770116111007!5m2!1sru!2sam"  loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
        </section>
    )
}