import './NotFound.css'

export const NotFound = () => {
    return (
        <>
            <header className="notFound-header"></header>
            <section className="notFound-section">
                <div className="container notFound-section__container">
                    <div className="notFound-section__content">
                        <h1 className="notFound-section__title page-title">404 — Emptiness</h1>
                        <p className="notFound-section__text">This page has wandered slightly off its path. Let’s go back and begin again.</p>
                    </div>
                    <img src="/images/error404.jpg" alt="" className='notFound-section__image' />
                </div>
            </section>
        </>
    )
}