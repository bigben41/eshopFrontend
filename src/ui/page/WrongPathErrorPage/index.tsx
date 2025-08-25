import { useRouteError } from "react-router-dom";
import TopNavbar from "../../component/TopNavbar.tsx";

export default function WrongPathErrorPage() {
    const error = useRouteError();
    console.error(error);
    document.title = "WrongPathError"

    return (
        <>
            <TopNavbar/>
            <h1 className="mt-3" style={{color: "red", textAlign: "center"}}>唔好亂入Path啦!</h1>
            <div className="d-flex justify-content-center">
                <img src="/public/image/JoeyWheeler.jpg"/>
            </div>
        </>
    );
}