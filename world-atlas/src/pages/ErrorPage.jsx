import { NavLink, useRouteError } from "react-router-dom";

export const ErrorPage = () => {
    const error = useRouteError();
    console.log(error);
    return (
        <div className="error-page">
            <h1>Oops! An error occurred.</h1>
            <h2>{error && error.data}</h2>
            <button>
                <NavLink to="/">Go Home</NavLink>
            </button>
        </div>
    );
};
