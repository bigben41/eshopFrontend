import {Button, Card, ListGroup} from "react-bootstrap";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faRightToBracket} from "@fortawesome/free-solid-svg-icons";
import {ProductListDto} from "../../../../data/dto/ProductDto.ts";
import {Link} from "react-router-dom";
import {useState} from "react";

type Props = {
    item: ProductListDto
}

export default function Product({item}: Props) {
    const [url, setUrl] = useState<string>("/public/image/cardback.jpg")

    setTimeout(() => {
            setUrl(item.image_url)
        }
        , 2000
    )

    return (
        <Card style={{height: '35rem', width: '18rem', background: "transparent"}} className="yo">
            <Card.Img style={{padding: '5px'}} variant="top" src={url}/>
            <ListGroup className="list-group-flush">
                <ListGroup.Item style={{fontSize: "24px", background: "transparent"}}>{item.name}</ListGroup.Item>
                <ListGroup.Item style={{fontSize: "24px", background: "transparent"}}>${item.price}</ListGroup.Item>
            </ListGroup>
            <Card.Body>
                <Link to={`/product/${item.pid}`}>
                    <Button>Detail <FontAwesomeIcon icon={faRightToBracket} beat
                                                    style={{color: "#ffffff",}}/></Button>
                </Link>
                {!item.has_stock && <span className="ms-3" style={{color:'red', fontSize:'22px'}}>暫時缺貨</span>}
            </Card.Body>

        </Card>
    )
}