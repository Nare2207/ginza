import './ExperienceSection.css'

export const ExperienceSection = ({ data }) => {
    return (
        <section className="experience-section">
            <div className="container experience-section__container">
                <div className="experience-section__content">
                    <h2 className="experience-section__title card-title">How was your Ginza experience?</h2>
                    {
                        data.experienceBlock.map(experience => (
                            <div className="experience-block">
                                <p className="content__text card-text">"{experience.text}"</p>
                                <span className="content__author">- {experience.author}</span>
                            </div>

                        ))
                    }
                </div>

                <img src="/images/experiance.avif" alt="" className="experience-section__image" />
            </div>
        </section>
    )
}