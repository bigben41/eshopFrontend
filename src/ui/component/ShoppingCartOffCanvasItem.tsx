import {Col, Row} from "react-bootstrap";
import {CartItemDto} from "../../data/dto/CartItemDto.ts";

type Props = {
    item: CartItemDto
}

export default function ShoppingCartOffCanvasItem({item}: Props) {
    return (
        <div>
            <Row>
                <Col>
                    <div className="d-flex justify-content-center">
                        <img src={item.image_url} height="100"/>
                    </div>
                </Col>
                <Col>
                    <h5>{item.name}</h5>
                    <p>Price: ${item.price}<br/>
                        Quantity: {item.cart_quantity}</p>
                </Col>
            </Row>
            <hr/>
        </div>
    )
}