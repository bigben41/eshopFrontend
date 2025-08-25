import TopNavbar from "../../component/TopNavbar.tsx";
export default function ErrorPage() {
    document.title = "Error!!!"

    return (
        <>
            <TopNavbar/>
            <h1 className="mt-3" style={{color: "red", textAlign: "center"}}>出錯啦!</h1>
            <div className="d-flex justify-content-center">
                <img src="/public/image/R.jpg"/>
            </div>
        </>
    )
}