import { NavLink } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";

export const Header = () => {
    const [showMenu, setShowMenu] = useState(false);

    const handleButtonToggle = () => {
        return setShowMenu(!showMenu);
    };
    return (
        <header>
            <div className="header-container">
                <div className="container navbar-flex">
                    <div className="logo">
                        <NavLink to="/">
                            <h1>WorldAtlas</h1>
                        </NavLink>
                    </div>
                    <nav className={showMenu ? "menu-mobile" : "menu-web"}>
                        <ul>
                            <li>
                                <NavLink to="/">Home</NavLink>
                            </li>
                            <li>
                                <NavLink to="/about">About</NavLink>
                            </li>
                            <li>
                                <NavLink to="/contact">Contact</NavLink>
                            </li>
                            <li>
                                <NavLink to="/country">Country</NavLink>
                            </li>
                        </ul>
                    </nav>
                    <div className="ham-menu">
                        <button
                            onClick={handleButtonToggle}
                            className="ham-menu-btn"
                        >
                            <GiHamburgerMenu />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};
