import TopNavbar from "../../component/TopNavbar.tsx";
import * as CartItemApi from "../../../api/CartItemApi.ts"
import * as TransactionApi from "../../../api/TransactionApi.ts"
import {useContext, useEffect, useState} from "react";
import CartItemList from "./component/CartItemList.tsx";
import {CartItemDto} from "../../../data/dto/CartItemDto.ts";
import TableLoadingSpinner from "../../component/TableLoadingSpinner.tsx";
import {useNavigate} from "react-router-dom";
import {LoginUserContext} from "../../../App.tsx";
import {Button, Container, Spinner} from "react-bootstrap";
import {faMoneyCheckDollar} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import EmptyCart from "./component/EmptyCart.tsx";
import Disclaimer from "../../component/Disclaimer.tsx";
//import mockdata from "./cartresponse.json"

export default function ShoppingCartPage() {
    const [cartItemList, setCartItemList]
        = useState<CartItemDto[] | undefined>(undefined)
    const [totalPrice, setTotalPrice]
        = useState<number>(0)
    const [isPrepareTransaction, setIsPrepareTransaction]
        = useState<boolean>(false);
    const navigate = useNavigate();
    const loginUser = useContext(LoginUserContext);


    const getCartItemDtoList = async () => {
        //setCartItemList(mockdata);
        try {
            const data = await CartItemApi.getAllCartItem()
            setCartItemList(data);
            calTotalPrice(data);
            document.title = "ShoppingCart";
        } catch (err) {
            navigate("/error")
        }
    }

    const handleCheckout = async () => {
        try {
            setIsPrepareTransaction(true);
            const transactionData = await TransactionApi.prepareTransaction();
            navigate(`/checkout/${transactionData.tid}`);
        } catch (err) {
            navigate("/error")
        }
    }

    const renderCartItemContainer = (cartItemList: CartItemDto[]) => {
        if (cartItemList.length > 0) {
            return (
                <div style={{
                    background: 'linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url("/public/image/Yan.jpg") center center/cover no-repeat fixed'
                }}>
                    <CartItemList setCartItemList={setCartItemList}
                                  cartItemList={cartItemList}
                                  calTotalPriceWhenChange={calTotalPrice}
                    />
                    <Container className="d-flex justify-content-end">
                        <div>
                            <h3>
                                Total: ${totalPrice}
                            </h3>
                            {
                                isPrepareTransaction
                                    ? <Spinner variant="info"/>
                                    : <Button
                                        style={{color: "white"}}
                                        variant="info"
                                        size={"lg"}
                                        onClick={handleCheckout}
                                    >
                                        Pay <FontAwesomeIcon icon={faMoneyCheckDollar} beat size="lg"
                                                             style={{color: "#ffffff",}}/>
                                    </Button>
                            }
                        </div>
                    </Container>
                    <div style={{height:'420px'}}></div>
                    <Disclaimer/>
                </div>
            )
        } else {
            return (
                <EmptyCart/>
            )
        }
    }

    const calTotalPrice = (cartItemList: CartItemDto[]) => {
        let total = 0;
        for (const cartItem of cartItemList) {
            total += cartItem.price * cartItem.cart_quantity;
        }
        setTotalPrice(total);
    }

    useEffect(() => {
        if (loginUser) {
            getCartItemDtoList();
        } else if (loginUser === null) {
            navigate("/login")
        }
    }, [loginUser]);

    return (
        <>
            <TopNavbar/>
            {
                cartItemList
                    ?
                    renderCartItemContainer(cartItemList)
                    : <TableLoadingSpinner/>
            }
        </>
    )
}