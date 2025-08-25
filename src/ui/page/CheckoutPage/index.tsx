import CheckoutItemList from "./component/CheckoutItemList.tsx";
import {Col, Container, Row, Spinner} from "react-bootstrap";
// import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
// import {faMoneyCheckDollar} from "@fortawesome/free-solid-svg-icons";
import {useContext, useEffect, useState} from "react";
import {TransactionDto} from "../../../data/dto/TransactionDto.ts";
import TableLoadingSpinner from "../../component/TableLoadingSpinner.tsx";
import {useNavigate, useParams} from "react-router-dom";
import * as TransactionApi from "../../../api/TransactionApi.ts"
import {LoginUserContext} from "../../../App.tsx";
import "../PaymentPage/PaymentPage.css"

type Params = {
    transactionId: string
}

export default function CheckoutPage() {
    const params = useParams<Params>();
    const navigate = useNavigate();
    const loginUser = useContext(LoginUserContext);

    const [transactionData, setTransactionData]
        = useState<TransactionDto | undefined>(undefined);
    const [isCheckout, setIsCheckout] = useState<boolean>(false);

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
        document.title = "Checkout";
        if (loginUser) {
            getTransactionData();
        } else if (loginUser === null) {
            navigate("/login")
        }
        // if (transactionData && transactionData.status === "SUCCESS" ||
        //     transactionData && transactionData.status === "PREPARE") {
        //     navigate("/shoppingcart")
        // }
    }, [loginUser]);

    const calTotalPrice = (transactionItem: TransactionDto) => {
        let total = 0;
        for (const transactionProductItem of transactionItem.items) {
            total += transactionProductItem.product.price * transactionProductItem.quantity;
        }
        return total;
    }

    const handlePayment = async () => {
        try {
            if (params.transactionId) {
                setIsCheckout(true);
                await TransactionApi.payTransactionById(params.transactionId);
                const finishTransactionData = await TransactionApi.finishTransactionById(params.transactionId);
                navigate(`/thankyou/${finishTransactionData.tid}`);
            } else {
                navigate("/error")
            }
        } catch (err) {
            navigate("/error")
        }
    }

    return (
        transactionData ?
            (
                <>
                    <Row>
                        <Col>
                            <CheckoutItemList itemList={transactionData.items}/>
                            <Container className="d-flex justify-content-end">
                                <div>
                                    <h3>
                                        Total: ${calTotalPrice(transactionData)}
                                    </h3>
                                    {/*{isCheckout*/}
                                    {/*    ? <Spinner variant="info"/>*/}
                                    {/*    : <Button style={{color: "white"}}*/}
                                    {/*              variant="info"*/}
                                    {/*              size={"lg"}*/}
                                    {/*              onClick={handlePayment}*/}
                                    {/*    >*/}
                                    {/*        Pay <FontAwesomeIcon icon={faMoneyCheckDollar} beat size="lg"*/}
                                    {/*                             style={{color: "#ffffff",}}/>*/}
                                    {/*    </Button>*/}
                                    {/*}*/}
                                </div>
                            </Container>
                        </Col>
                        <Col>
                            <div id="paymentback">
                                <h1 style={{color: "white"}}
                                    className="mt-3 d-flex justify-content-center">"真實可靠"嘅第三方支付平台</h1>
                                <Container className="mt-3">
                                    <div id="payform" className="px-4">
                                        <p id="h8" className="py-3">Payment Details</p>
                                        <div className='radio' data-value="credit">
                                            <img src="https://i.imgur.com/28akQFX.jpg" width="200px" height="60px"/>
                                        </div>
                                        <div className="row gx-3">
                                            <div className="col-12">
                                                <div className="d-flex flex-column">
                                                    <p className="paytext mb-1">Person Name</p>
                                                    <input className="form-control mb-3" type="text"
                                                           placeholder="Name"/>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="d-flex flex-column">
                                                    <p className="paytext mb-1">Card Number</p>
                                                    <input className="form-control mb-3" type="text"
                                                           placeholder="1234 5678 9012 3456"/>
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="d-flex flex-column">
                                                    <p className="paytext mb-1">Expiry</p>
                                                    <input className="form-control mb-3" type="text"
                                                           placeholder="MM/YYYY"/>
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="d-flex flex-column">
                                                    <p className="paytext mb-1">CVV/CVC</p>
                                                    <input className="form-control mb-3 pt-2 " type="password"
                                                           placeholder="***"/>
                                                </div>
                                            </div>
                                            {isCheckout
                                                ? <div className="col-12" >
                                                    <div id="btn-pay" className="btn mb-3" style={{cursor:'auto'}}>
                                                    <span style={{color: "whitesmoke", fontSize: 30}}
                                                          className="paytext ps-3">
                                                        <Spinner variant="light"/>
                                                    </span>
                                                    </div>
                                                </div>
                                                : <div className="col-12"
                                                       onClick={handlePayment}
                                                >
                                                    <div id="btn-pay" className="btn mb-3" >
                                                    <span style={{color: "whitesmoke", fontSize: 30}}
                                                          className="paytext ps-3">Pay</span>
                                                    </div>
                                                </div>
                                            }

                                        </div>
                                    </div>
                                </Container>
                            </div>
                        </Col>
                    </Row>
                </>
            ) :
            (
                <TableLoadingSpinner/>
            )
    )
}