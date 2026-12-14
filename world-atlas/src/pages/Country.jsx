import { useEffect, useState, useTransition } from "react";
import { getCountryData } from "../api/postApi";
import { Loader } from "../components/UI/Loader";
import { CountryCard } from "../components/layouts/CountryCard";
import { SearchFilter } from "../components/UI/SearchFilter";

export const Country = () => {
    const [isPending, startTransition] = useTransition();
    const [countries, setCountries] = useState([]);

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    console.log(search, filter);

    const searchCountry = (country) => {
        if (search) {
            return country.names.common
                .toLowerCase()
                .includes(search.toLowerCase());
        }
        return country;
    };

    const filterRegion = (country) => {
        if (filter === "All") return country;
        return country.region === filter;
    };

    const filteredCountries = countries.filter(
        // country = object
        (country) => searchCountry(country) && filterRegion(country),
    );

    useEffect(() => {
        startTransition(async () => {
            const res = await getCountryData();

            const data = res.data.data.objects;
            setCountries(data);
        });
    }, []);

    if (isPending) return <Loader />;
    return (
        <section className="country-section">
            <SearchFilter
                search={search}
                setSearch={setSearch}
                filters={filter}
                setFilter={setFilter}
                countries={countries}
                setCountries={setCountries}
            />
            <ul>
                {filteredCountries.map((currCountry, index) => {
                    return <CountryCard key={index} country={currCountry} />;
                })}
            </ul>
        </section>
    );
};
