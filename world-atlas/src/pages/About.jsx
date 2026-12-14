import countryData from "../api/countryData.json";

export const About = () => {
    return (
        <section className="about-container">
            <h2 className="about-heading">
                Here are the Interesting Facts
                <br />
                we're proud of
            </h2>

            <ul className="country-container">
                {countryData.map((currCountry) => {
                    const {
                        id,
                        countryName,
                        capital,
                        interestingFact,
                        population,
                    } = currCountry;
                    return (
                        <li key={id}>
                            <h2>{countryName}</h2>
                            <h3>{capital}</h3>
                            <p>
                                <span>{interestingFact}</span>
                            </p>
                            <p>
                                Population: <span>{population}</span>
                            </p>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};
