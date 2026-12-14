import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export const HeroSection = () => {
    return (
        <main className="main hero-section">
            <div className="home-container">
                <div className="hero-content">
                    <h1 className="hero-heading">
                        Explore the Wrold, One Country at a Time
                    </h1>

                    <p className="hero-para">
                        Discover the history, culture, and beauty of every
                        nation. Sort, search, and filter through countries to
                        find the deatils you want.
                    </p>
                    <NavLink to="/country">
                        <button className="hero-btn">
                            Start Exploring
                            <FaLongArrowAltRight />
                        </button>
                    </NavLink>
                </div>
                <div className="hero-image">
                    <img src="/images/worldAtlas.png" alt="World Atlas" />
                </div>
            </div>
        </main>
    );
};
