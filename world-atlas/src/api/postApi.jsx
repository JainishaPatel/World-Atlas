import axios from "axios";

const api = axios.create({
    baseURL: "https://api.restcountries.com/countries/v5",
    headers: {
        Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
    },
});

export const getCountryData = () => {
    return api.get("", {
        params: {
            limit: 50,
            offset: 100,
            pretty: 1,
        },
    });
};

export const getIndividualCountryDetails = (countryName) => {
    return api.get("", {
        params: {
            q: countryName,
        },
    });
};

/*
--> baserUrl/param
return api.get("", param)

--> baseUrl?key1=val1&key2=val2 (query string params) 
return api.get("", {
    params: {
        limit: 50,
        offset: 0,
        pretty: 1
    }
})
*/
