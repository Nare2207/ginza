import './HomeHeader.css'
import { NavLink } from 'react-router'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'

export const HomeHeader = () => {
     const mediaBlock = [
        {
            path: "https://twitter.com/",
            icon: <FaTwitter />
        },
        {
            path: "https://www.facebook.com/",
            icon: <FaFacebook />
        },
        {
            path: "https://www.instagram.com/",
            icon: <FaInstagram />
        }
    ]

    return(
        <header className="home__header page__header">
            <div className="container home__header-container">
                <div className='element'></div>
                <h1 className="home-page__title page-title">Authentic cuisine, made entirely from scratch.</h1>
                <div className="media-block">
                    {
                        mediaBlock.map(mediaItem => (
                            <NavLink className="icon" to={mediaItem.path}>{mediaItem.icon}</NavLink>
                        ))
                    }
                </div>
            </div>
        </header>
    )
}