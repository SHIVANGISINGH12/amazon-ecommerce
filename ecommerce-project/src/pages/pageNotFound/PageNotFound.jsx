import { Header } from "../../components/Header";
import "./PageNotFound.css";

export function PageNotFound({ cart }) {
    return (
        <>
            <Header cart={cart} />
            <div className="container">
                <h3>Page Not Found.</h3>
            </div>
        </>
    );
}
