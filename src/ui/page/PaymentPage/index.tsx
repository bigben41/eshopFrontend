import "./PaymentPage.css";
import {Container} from "react-bootstrap";

export default function PaymentPage() {
    return (
        <div id="paymentback">
            <h1 style={{color:"white"}} className="mt-3 d-flex justify-content-center">"真實可靠"嘅第三方支付平台</h1>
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
                                <input className="form-control mb-3" type="text" placeholder="Name"/>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="d-flex flex-column">
                                <p className="paytext mb-1">Card Number</p>
                                <input className="form-control mb-3" type="text" placeholder="1234 5678 9012 3456"/>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="d-flex flex-column">
                                <p className="paytext mb-1">Expiry</p>
                                <input className="form-control mb-3" type="text" placeholder="MM/YYYY"/>
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="d-flex flex-column">
                                <p className="paytext mb-1">CVV/CVC</p>
                                <input className="form-control mb-3 pt-2 " type="password" placeholder="***"/>
                            </div>
                        </div>
                        <div className="col-12">
                            <div id="btn-pay" className="btn mb-3">
                                <span style={{color: "whitesmoke", fontSize: 30}} className="paytext ps-3">Pay</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    )
}