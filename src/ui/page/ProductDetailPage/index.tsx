import {Button, Col, Container, Image, Row, Spinner} from "react-bootstrap";
import TopNavbar from "../../component/TopNavbar.tsx";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCartShopping} from "@fortawesome/free-solid-svg-icons";
import QuantitySelector from "../../component/QuantitySelector.tsx";
import {useNavigate, useParams} from "react-router-dom";
import {useContext, useEffect, useState} from "react";
import {ProductDetailDto} from "../../../data/dto/ProductDto.ts";
import TableLoadingSpinner from "../../component/TableLoadingSpinner.tsx";
import * as ProductApi from "../../../api/ProductApi.ts"
import * as CartItemApi from "../../../api/CartItemApi.ts"
import {LoginUserContext} from "../../../App.tsx";
import AddedToCartToast from "./component/AddedToCartToast.tsx";
import "./prodetail.css"
import Disclaimer from "../../component/Disclaimer.tsx";

type Params = {
    productId: string
}

export default function ProductDetail() {
    const {productId} = useParams<Params>()
    const [quantity, setQuantity] = useState<number>(1)
    const [productDetail, setProductDetail] =
        useState<ProductDetailDto | undefined>(undefined)
    const [isAddingCart, setIsAddingCart] = useState<boolean>(false);
    const [isLowestQuantity, setIsLowestQuantity] = useState<boolean>(false);
    const [isHighestQuantity, setIsHighestQuantity] = useState<boolean>(false);
    const [showToast, setShowToast] = useState<boolean>(false);

    const navigate = useNavigate();
    const loginUser = useContext(LoginUserContext);

    const handleMinus = () => {
        if (quantity > 1) {
            setQuantity((quantity) => quantity - 1)
        } else {
            setIsLowestQuantity(true)
            setTimeout(() => {
                    setIsLowestQuantity(false)
                }
                , 2000
            )
        }
    }

    const handlePlus = () => {
        if (productDetail && quantity < productDetail.stock) {
            setQuantity((quantity) => quantity + 1)
        } else {
            setIsHighestQuantity(true)
            setTimeout(() => {
                    setIsHighestQuantity(false)
                }
                , 2000
            )
        }
    }

    const renderAddToCartButton = () => {
        if (isAddingCart) {
            return (
                <Spinner className="ms-3" variant="primary"/>
            )
        } else {
            return (
                <Button
                    className="ms-3"
                    onClick={handleAddToCart}
                >
                    <FontAwesomeIcon icon={faCartShopping} beat style={{color: "#ffffff",}}/>
                </Button>
            )
        }
    }

    const renderSelectorAndButton = (productDetail: ProductDetailDto) => {
        if (productDetail.stock) {
            return (
                <>
                    <div className="d-flex">
                        <QuantitySelector
                            quantity={quantity}
                            handleMinus={handleMinus}
                            handlePlus={handlePlus}
                        />
                        {renderAddToCartButton()}
                    </div>
                    {renderExtremeQuantitySituation()}
                </>
            )
        } else {
            return (
                <h3 style={{color: "red"}}>Sorry, No Stock. </h3>
            )
        }
    }

    const renderExtremeQuantitySituation = () => {
        return (
            <>
                {
                    isLowestQuantity && <p style={{color: 'red', fontSize:'20px', fontWeight:'bold'}}>唔可以減到0</p>
                }
                {
                    isHighestQuantity && <p style={{color: 'red', fontSize:'20px', fontWeight:'bold'}}>超出最大庫存量</p>
                }
            </>
        )
    }

    const getProductDetail = async (productId: string) => {
        try {
            const response = await ProductApi.getProductDetail(productId);
            setProductDetail(response)
            document.title = response.name
        } catch (err) {
            navigate("/error")
            location.reload()
        }
    }

    const handleAddToCart = async () => {
        try {
            if (loginUser) {
                setIsAddingCart(true);
                await CartItemApi.putCartItem(productDetail!.pid, quantity);
                setIsAddingCart(false);
                setShowToast(true);
            } else if (loginUser === null) {
                navigate("/login")
            }
        } catch (err) {
            navigate("/error")
        }
    }

    useEffect(() => {
        if (productId) {
            getProductDetail(productId);
        }
    }, []);

    return (
        <>
            <TopNavbar/>

            {
                productDetail
                    ? (
                        <body id="productdetail">
                        <div style={{height: 80}}></div>
                        <Container className="mt-5">
                            <Row>
                                <Col>
                                    <div className="d-flex justify-content-center"
                                         style={{
                                             border: '2px darkblue solid',
                                             padding: '20px',
                                             borderRadius: '10px'
                                         }}
                                    >
                                        <Image src={productDetail.image_url}/>
                                    </div>
                                </Col>
                                <Col>
                                    <Row>
                                        <Col>
                                            <Container>
                                                <br/>
                                                <h1>{productDetail.name}</h1>
                                                <hr style={{height: '5px', borderWidth: '0', backgroundColor: 'black'}}/>
                                                <br/>
                                                <h3>Description </h3>
                                                <h5>{productDetail.description}</h5><br/>
                                                <h3 style={{background: 'rgba(255, 255, 0, 0.5)'}}>Price :
                                                    ${productDetail.price}</h3><br/>
                                                <h3>Stock : {productDetail.stock}</h3><br/><br/>
                                                {renderSelectorAndButton(productDetail)}
                                            </Container>
                                        </Col>
                                        <Col>
                                            <div style={{
                                                width: "100%",
                                                height: "520px",
                                                backgroundImage: `url(/public/image/yugiohgif.gif)`,
                                                backgroundRepeat: "no-repeat",
                                                backgroundPosition: "center",
                                                backgroundSize: "contain",

                                            }}>
                                            </div>
                                        </Col>
                                    </Row>
                                </Col>

                            </Row>
                        </Container>
                        <div style={{height: 140}}></div>
                        <Disclaimer/>
                        </body>
                    ) : (
                        <TableLoadingSpinner/>
                    )
            }

            <AddedToCartToast showToast={showToast} setShowToast={setShowToast}/>
        </>
    )
}