import './AboutSection.css'

export const AboutSection = ({data}) => {
    return(
        <section className="about-section">
            <div className="container about-section__container">
                {
                    data.aboutSection.map(about => (
                        <article className="about-section__card">
                            <img src={`/images/${about.image}`} alt="" className="about-section__card-img" />
                            <div className="about-section__card-content">
                                <h2 className="about-section__title card-title">{about.title}</h2>
                                <p className="about-section__text card-text">{about.text} <span>{about.text1}</span></p>
                            </div>
                        </article>
                    ))
                }
            </div>
        </section>
    )
}