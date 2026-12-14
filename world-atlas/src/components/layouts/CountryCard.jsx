import { NavLink } from "react-router-dom";

export const CountryCard = ({ country }) => {
    const { flag, names, population, region, capitals } = country;

    return (
        <li>
            <div className="country-flag">
                <img src={flag.url_svg} alt={flag.description} />
            </div>
            <div className="country-info">
                <h2 className="country-name">{names.common}</h2>
                <p>
                    Population: <span>{population.toLocaleString()}</span>
                </p>
                <p>
                    Region: <span>{region}</span>
                </p>
                <p>
                    Capital: <span>{capitals?.[0]?.name || "N/A"}</span>
                </p>
                <NavLink to={`/country/${names.common}`} country={country}>
                    <button>Read More</button>
                </NavLink>
            </div>
        </li>
    );
};
