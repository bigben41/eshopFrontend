import {Link} from "react-router-dom";

export default function EmptyCart(){
    return (
        <>
            <Link to={"/"}>
                <h1 className="mt-3" style={{textAlign:"center"}}>去買啲嘢啦!</h1>
            </Link>
            <div className="d-flex justify-content-center">
                <img src="/public/image/yugiPoint.png"/>
            </div>
        </>
    )

}
