import './MenuHeader.css'

export const MenuHeader = () => {
    return (
        <header className="menu-header page__header">
            <div className="container menu-header__container">
                <h1 className="page-title menu-header__title">Our Menu</h1>
            </div>
            <div className="green-advertisment">
                <h2 className="green-advertisment__title">Order today and get 20% off delivery with Uber Eats.</h2>
                <button className="green-advertisment__btn page__btn">Order now</button>
            </div>
        </header>
    )
}