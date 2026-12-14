import { useEffect, useState, useTransition } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getIndividualCountryDetails } from "../../api/postApi";
import { Loader } from "../UI/Loader";

export const CountryDetails = () => {
    const params = useParams();
    const countryName = params.id;

    const [isPending, startTransition] = useTransition();
    const [country, setCountry] = useState({});

    useEffect(() => {
        startTransition(async () => {
            const res = await getIndividualCountryDetails(countryName);
            const countryArr = res.data.data.objects;
            const matchedCountry = countryArr.find((currCountry) => {
                return currCountry.names.common === params.id;
            });
            setCountry(matchedCountry);
        });
    }, []);

    const {
        // borders, // array
        capitals, // array of an obj
        continents, // array
        currencies, // array of an obj
        flag, // obj
        languages, // array of an objs
        names, // obj
        population, // pproperty
        region, // property
        timezones, // array
        tlds, // array
    } = country;

    if (isPending) return <Loader />;

    return (
        <div className="country-details-container">
            <div className="country-flag-icon">
                <img src={flag?.url_svg} alt={flag?.description} />
            </div>
            <div className="country-details">
                <h2>{names?.common}</h2>
                <p>
                    Native Names:
                    <span>
                        {Object.keys(country?.names?.native ?? {})
                            .map((currKey) => {
                                return names.native[currKey].common;
                            })
                            .join(", ")}
                    </span>
                </p>
                <p>
                    Population: <span>{population?.toLocaleString()}</span>
                </p>
                <p>
                    Region: <span>{region}</span>
                </p>
                <p>
                    Capital: <span>{capitals?.[0]?.name || "N/A"}</span>
                </p>
                <p>
                    Continent: <span>{continents?.[0]}</span>
                </p>
                <p>
                    Currencies:{" "}
                    <span>
                        {`${currencies?.[0].symbol} ( ${currencies?.[0].name} )`}
                    </span>
                </p>
                <ul>
                    Languages:
                    {languages?.map((currLan, index) => {
                        return (
                            <li key={index}>
                                <span>{`${currLan.name} ( ${currLan.native_name} )`}</span>
                            </li>
                        );
                    })}
                </ul>
                <p>
                    Timezone: <span>{timezones?.[0]}</span>
                </p>
                <p>
                    Domain: <span>{tlds?.[0]}</span>
                </p>
            </div>
            <NavLink to="/country">
                <button className="go-back-btn">Go Back</button>
            </NavLink>
        </div>
    );
};
