import './InfoSection.css'

export const InfoSection = ({ data }) => {
    return (
        <section className="info-section">
            <div className="container info-section__container">
                {
                    data.infoBlock.map(info => (
                        <article className="info">
                            <div className="info-content">
                                <h2 className="info-content__title section-title">{info.title}</h2>
                                <p className="info-content__text">{info.text}</p>
                            </div>
                            <img src={`/images/${info.image}`} alt="" className="info__image" />
                        </article>
                    ))
                }
            </div>
        </section>
    )
}