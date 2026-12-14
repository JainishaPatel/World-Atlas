// import countries from "../../api/countries.json";
import regions from "../../api/regions.json";

export const SearchFilter = ({
    search,
    setSearch,
    filter,
    setFilter,
    countries,
    setCountries,
}) => {
    const handleInputChange = (event) => {
        event.preventDefault();
        setSearch(event.target.value);
    };

    const handleSelectChange = (event) => {
        event.preventDefault();
        setFilter(event.target.value);
    };

    const sortCountries = (value) => {
        const sortCountryArr = [...countries].sort((a, b) => {
            return value === "asc"
                ? a.names.common.localeCompare(b.names.common)
                : b.names.common.localeCompare(a.names.common);
        });
        setCountries(sortCountryArr);
    };

    return (
        <div className="search-filter-container">
            <input
                type="text"
                id="search"
                placeholder="search"
                name="search"
                value={search}
                onChange={handleInputChange}
                className="search-input"
            />

            <div className="asc-dec-btn-container">
                <button onClick={() => sortCountries("asc")}>Ascending</button>
                <button onClick={() => sortCountries("dec")}>Descending</button>
            </div>

            <div>
                <select
                    id="country"
                    className="select-section"
                    name="country"
                    value={filter}
                    onChange={handleSelectChange}
                >
                    {regions.map((currRegion, index) => {
                        const { value, label } = currRegion;
                        return (
                            <option key={index} value={value}>
                                {label}
                            </option>
                        );
                    })}
                </select>
            </div>
        </div>
    );
};
