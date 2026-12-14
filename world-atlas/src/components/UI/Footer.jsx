import footerData from "../../api/footerApi.json";
import { MdPlace } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { TbMailPlus } from "react-icons/tb";
import { FaInstagram } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export const Footer = () => {
    const footerIcon = {
        MdPlace: <MdPlace />,
        IoCallSharp: <IoCallSharp />,
        TbMailPlus: <TbMailPlus />,
        FaInstagram: <FaInstagram />,
    };
    return (
        <footer className="footer-container">
            <ul>
                {footerData.map((currData, index) => {
                    const { icon, title, details, link, target } = currData;
                    return (
                        <li key={index}>
                            <NavLink></NavLink>
                            <div className="footer-icon">
                                <NavLink to={link} target={target}>
                                    {footerIcon[icon]}
                                </NavLink>
                            </div>
                            <div className="footer-info">
                                <h2>{title}</h2>
                                <p>{details}</p>
                            </div>
                        </li>
                    );
                })}
            </ul>

            <p className="copyright">
                Copyright &copy; 2026, All Right Reserved
            </p>
        </footer>
    );
};
