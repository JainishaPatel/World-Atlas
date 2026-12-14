import { Outlet } from "react-router";
import { Header } from "../UI/Header";
import { Footer } from "../UI/Footer";
export const AppLayout = () => {
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    );
};
