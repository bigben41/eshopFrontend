import {Button, Offcanvas} from "react-bootstrap";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faMoneyCheckDollar} from "@fortawesome/free-solid-svg-icons";
import {useState} from "react";
import {CartItemDto} from "../../data/dto/CartItemDto.ts";
import * as CartItemApi from "../../api/CartItemApi.ts";
import {useNavigate} from "react-router-dom";
import ShoppingCartOffCanvasItem from "./ShoppingCartOffCanvasItem.tsx";
import TableLoadingSpinner from "./TableLoadingSpinner.tsx";
//import mockdata from "../page/ShoppingCartPage/cartresponse.json"



type Props = {
    show: boolean,
    handleClose: () => void
}
export default function ShoppingCartOffCanvas({show, handleClose}: Props) {
    const [cartItemList, setCartItemList]
        = useState<CartItemDto[]|undefined>(undefined);


    const navigate = useNavigate();

    const getCartItemDtoList = async () => {
        try{
            setCartItemList(await CartItemApi.getAllCartItem());
        } catch (err) {
            navigate("/error")
        }
    }

    const calTotalPrice = (cartItemList:CartItemDto[]):number => {
        //     return cartItemList.map((item):number=>(
        //         item.price
        //     )).reduce((total,item)=>(
        //         total + item
        //     ));
        // }
        let total = 0;
        for (const cartItem of cartItemList) {
            total += cartItem.price * cartItem.cart_quantity;
        }
        return total;
    }

    return (
        <Offcanvas show={show}
                   onHide={handleClose}
                   onEnter={getCartItemDtoList}
                   onExited={() => {
                       setCartItemList(undefined)
                   }}
                   placement="end">
            <Offcanvas.Header closeButton>
                <Offcanvas.Title style={{width:"100%"}}>
                    <h2>Shopping Cart</h2>
                    {
                        cartItemList && cartItemList.length === 0
                            ?<h2 style={{color:"red"}}>你的購物車空空如也</h2>
                            : <div className="d-flex justify-content-between">
                        <h4>
                            Total: ${
                            cartItemList &&
                            calTotalPrice(cartItemList)
                        }
                        </h4>
                        <Button variant="info" className="align-content-end"
                                onClick={() => {
                                    navigate("/shoppingcart")
                                }}>
                            <FontAwesomeIcon icon={faMoneyCheckDollar} beat size="lg" style={{color: "#ffffff",}}/>
                        </Button>
                    </div>
                    }
                </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
                {
                    cartItemList
                        ?cartItemList.map((cartItem)=>(
                            <ShoppingCartOffCanvasItem item={cartItem} key={cartItem.pid}/>
                    )): <TableLoadingSpinner/>
                }
            </Offcanvas.Body>
        </Offcanvas>
    )
}