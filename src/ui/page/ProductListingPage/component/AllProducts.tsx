import {Container, Row} from "react-bootstrap";
import "./AllProducts.css"
import {ProductListDto} from "../../../../data/dto/ProductDto.ts";
import Product from "./Product.tsx";

type Props = {
    productList: ProductListDto[]
}
export default function AllProducts({productList}: Props) {
    return (
        <div style={{
            background: 'linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url("/public/image/onetosix.png") center center/cover no-repeat fixed'
        }}
        >
            <Container>
                <Row id="haha">
                    {
                        // Array.from({length:8}).map(()=>(
                        // <Product/>
                        // ))
                        productList.map((productListDto) => (
                            <Product item={productListDto} key={productListDto.pid}/>
                        ))
                    }
                </Row>
            </Container>
        </div>
    );
}