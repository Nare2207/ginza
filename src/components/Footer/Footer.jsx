import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import './Footer.css'
import { NavLink } from 'react-router'

export const Footer = ({ data }) => {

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

    return (
        <footer className="footer">
            <div className="container footer__container">
                <div className="logo-media-block">
                    <img src="/images/logo.svg" alt="" />
                    <div className="media-block">
                        {
                            mediaBlock.map(mediaItem => (
                                <NavLink className="icon" to={mediaItem.path}>{mediaItem.icon}</NavLink>
                            ))
                        }
                    </div>
                </div>
                <div className="footer__info-block">
                    {
                        data.footerBlock.map(item => (
                            <article className='info-block__item'>
                                <h2 className="info-block__item-title">{item.title}</h2>
                                <ul className="nested-list">
                                    {
                                        item.nested.map(nested => (
                                            <li className="nested-list__item">
                                                <NavLink to={nested.path}>{nested.text}</NavLink>
                                            </li>
                                        ))
                                    }

                                </ul>
                            </article>
                        ))
                    }
                </div>
            </div>
        </footer>
    )
}