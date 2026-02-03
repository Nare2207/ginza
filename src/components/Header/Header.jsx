import { NavLink } from "react-router"
import './Header.css'
import { GiHamburgerMenu } from "react-icons/gi"
import { useState } from "react"
import { FaCircleXmark } from "react-icons/fa6"

export const Header = ({ data }) => {
    const [open, setOpen] = useState(false)


    return (
        <header className="header">
            <div className="container header-container">
                <img src="/images/logo.svg" alt="" />
                <nav className="nav">
                    <button className="burger-menu">
                        {
                            open ? <FaCircleXmark className="x-mark" onClick={() => setOpen(prev => !prev)}/> : <GiHamburgerMenu onClick={() => setOpen(prev => !prev)} />
                        }
                    </button>
                    <ul className={`nav-menu ${open ? "menu--opened" : ""}`} >
                        {
                            data.navList.map(item => (
                                <li className="nav-menu__item" key={item.path}>
                                    <NavLink to={item.path}>{item.page}</NavLink>
                                </li>
                            ))
                        }
                    </ul>
                </nav>
            </div>
        </header>
    )
}