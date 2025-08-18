
import { Metadata } from "next";
import NotFound from "./components/not-found";

export const metadata: Metadata = {
    title: "Step Events | 404 Page",
};

const ErrorPage = () => {
    return (
        <NotFound />
    );
};

export default ErrorPage;
