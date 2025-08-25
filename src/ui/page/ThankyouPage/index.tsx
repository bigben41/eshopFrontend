import TopNavbar from "../../component/TopNavbar.tsx";
import {useNavigate, useParams} from "react-router-dom";
import {useContext, useEffect, useState} from "react";
import {LoginUserContext} from "../../../App.tsx";
import {TransactionDto} from "../../../data/dto/TransactionDto.ts";
import * as TransactionApi from "../../../api/TransactionApi.ts";
import BoughtItemList from "./component/BoughtItemList.tsx";
import TableLoadingSpinner from "../../component/TableLoadingSpinner.tsx";
import {Container} from "react-bootstrap";

type Params = {
    transactionId: string
}

export default function ThankyouPage() {
    const params = useParams<Params>();
    const navigate = useNavigate();
    const loginUser = useContext(LoginUserContext);

    const [transactionData, setTransactionData]
        = useState<TransactionDto | undefined>(undefined)
    const [countDown, setCountDown] = useState(5);

    const getTransactionData = async () => {
        try {
            if (params.transactionId) {
                const data = await TransactionApi.getTransactionById(params.transactionId)
                setTransactionData(data);
            } else {
                navigate("/error");
            }
        } catch (err) {
            navigate("/error")
        }
    }

    useEffect(() => {
        document.title = "ThankYou!";
        if (loginUser) {
            getTransactionData();
        } else if (loginUser === null) {
            navigate("/login")
        }
        setTimeout(()=>{
            setCountDown((countDown) => countDown - 1);
            if (countDown === 0){
                navigate("/");
            }
        }, 1000);
    }, [loginUser, countDown]);

    return (
        <>
            <TopNavbar/>
            <h1 className="mt-3" style={{textAlign: "center"}}>恭喜你距離成為決鬥王又近一步!!!</h1>
            <h2 style={{textAlign: "center"}}>{countDown}秒後回到主頁</h2>
            <div className="d-flex justify-content-center">
                <img src="/public/image/Joey.png"/>
            </div>
            {
                transactionData
                    ? <Container className="mt-3 mb-3" style={{width:"480px", border:"2px darkblue solid", borderRadius:"10px", background:"RGB(204,255,255,0.8)"}}>
                        <h4 className="d-flex justify-content-center">訂單編號: {transactionData.tid}</h4>
                    <hr/>
                        <BoughtItemList itemList={transactionData.items}/>
                    </Container>
                    : <TableLoadingSpinner/>
            }
        </>
    )
}