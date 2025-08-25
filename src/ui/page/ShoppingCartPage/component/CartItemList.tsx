import {Container, Table} from "react-bootstrap";
import {CartItemDto} from "../../../../data/dto/CartItemDto.ts";
import CartItem from "./CartItem.tsx";
import "./CartItemList.css"

type Props = {
    cartItemList: CartItemDto[]
    setCartItemList: (cartItemList: CartItemDto[]) => void
    calTotalPriceWhenChange: (cartItemList: CartItemDto[]) => void
}
export default function CartItemList({cartItemList, setCartItemList, calTotalPriceWhenChange}: Props) {
    return (
        <div>
            <div style={{height: 40}}></div>
            <Container>
                    <h1 style={{
                        color: 'blue',
                    }}>Shopping Cart</h1>
                <Table className="align-middle mt-3">
                    <thead>
                    <tr>
                        <th className="carttable" style={{background: "transparent"}}>Image</th>
                        <th className="carttable" style={{background: "transparent"}}>Name</th>
                        <th className="carttable" style={{background: "transparent"}}>Unit Price</th>
                        <th className="carttable" style={{background: "transparent"}}>Quantity</th>
                        <th className="carttable" style={{background: "transparent"}}>Sub-Total</th>
                        <th className="carttable" style={{background: "transparent"}}></th>
                    </tr>
                    </thead>
                    <tbody>
                    {
                        cartItemList.map((cartItem) => (
                            <CartItem
                                item={cartItem}
                                itemList={cartItemList}
                                key={cartItem.pid}
                                setCartItemList={setCartItemList}
                                calTotalPriceWhenChange={calTotalPriceWhenChange}
                            />
                        ))
                    }
                    </tbody>
                </Table>
            </Container>
        </div>
    )
}