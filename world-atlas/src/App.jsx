import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import { AppLayout } from "./components/layouts/AppLayout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Country } from "./pages/Country";
import { ErrorPage } from "./pages/ErrorPage";
import { CountryDetails } from "./components/layouts/CountryDetails";

export const App = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <AppLayout />,
            errorElement: <ErrorPage />,
            children: [
                {
                    path: "/",
                    element: <Home />,
                },
                {
                    path: "/about",
                    element: <About />,
                },
                {
                    path: "/contact",
                    element: <Contact />,
                },
                {
                    path: "/country",
                    element: <Country />,
                },
                {
                    path: "/country/:id", // :id = dynamic route
                    element: <CountryDetails />,
                },
            ],
        },
    ]);

    return (
        <>
            <RouterProvider router={router} />
        </>
    );
};
