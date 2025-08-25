import {CartItemDto} from "../../../../data/dto/CartItemDto.ts";
import {Button, Image, Spinner} from "react-bootstrap";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faTrashCan} from "@fortawesome/free-solid-svg-icons";
import QuantitySelector from "../../../component/QuantitySelector.tsx";
import {useState} from "react";
import * as CartItemApi from "../../../../api/CartItemApi.ts"

type Props = {
    item: CartItemDto
    itemList: CartItemDto[]
    setCartItemList: (cartItemList: CartItemDto[]) => void
    calTotalPriceWhenChange: (cartItemList: CartItemDto[])=>void
}

export default function CartItem({item, itemList, setCartItemList, calTotalPriceWhenChange}: Props) {
    const [quantity, setQuantity] = useState<number>(item.cart_quantity);
    const [isPatchingQuantity, setIsPatchingQuantity] = useState<boolean>(false);
    const [isLowestQuantity, setIsLowestQuantity] = useState<boolean>(false);
    const [isHighestQuantity, setIsHighestQuantity] = useState<boolean>(false);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);

    const handleMinus = async () => {
        if (quantity > 1) {
            setIsPatchingQuantity(true)
            const data = await CartItemApi.patchCartItem(item.pid, quantity - 1);
            setQuantity(data.cart_quantity)
            for (const cartItem of itemList) {
                if (cartItem.pid === item.pid){
                    cartItem.cart_quantity = data.cart_quantity;
                    calTotalPriceWhenChange(itemList);
                    break;
                }
            }
            setIsPatchingQuantity(false)
        } else {
            setIsLowestQuantity(true)
            setTimeout(() => {
                    setIsLowestQuantity(false)
                }
                , 2000
            )
        }
    }

    const handlePlus = async () => {
        if (quantity < item.stock) {
            setIsPatchingQuantity(true)
            const data = await CartItemApi.patchCartItem(item.pid, quantity + 1);
            setQuantity(data.cart_quantity)
            for (const cartItem of itemList) {
                if (cartItem.pid === item.pid){
                    cartItem.cart_quantity = data.cart_quantity;
                    calTotalPriceWhenChange(itemList);
                    break;
                }
            }
            setIsPatchingQuantity(false)
        } else {
            setIsHighestQuantity(true)
            setTimeout(() => {
                    setIsHighestQuantity(false)
                }
                , 2000
            )
        }
    }

    const handleDelete = async () => {
        setIsDeleting(true);
        await CartItemApi.deleteCartItem(item.pid);
        const updateList = itemList.filter((cartItem) => (
            cartItem.pid !== item.pid
        ));
        setCartItemList(updateList);
        calTotalPriceWhenChange(updateList);
        setIsDeleting(false);
    }

    return (
        <tr>
            <td className="carttable" style={{background:"transparent"}}>
                <Image src={item.image_url} height="120" ></Image>
            </td>
            <td className="carttable" style={{background:"transparent"}}> {item.name}</td>
            <td className="carttable" style={{background:"transparent"}}> {item.price.toLocaleString()}</td>
            <td className="carttable" style={{position:"relative", background:"transparent"}}>
                {
                    isPatchingQuantity
                        ? <Spinner variant="primary" className="ms-5"/>
                        :
                        <div style={{position:"absolute", top:"48px", right:'0px', left:'0px'}}>
                            <QuantitySelector
                                quantity={quantity}
                                handleMinus={handleMinus}
                                handlePlus={handlePlus}
                            />
                            {
                                isLowestQuantity && <p style={{color: 'red'}}>可以試下用垃圾桶</p>
                            }
                            {
                                isHighestQuantity && <p style={{color: 'red'}}>超出最大庫存量</p>
                            }
                        </div>
                }
            </td>
            <td className="carttable" style={{background:"transparent"}}>{(quantity * item.price).toLocaleString()}</td>
            <td className="carttable" style={{background:"transparent"}}>
                {
                    isDeleting
                        ? <Spinner variant="danger"/>
                        : <Button variant="danger"
                                  onClick={handleDelete}
                        >
                            <FontAwesomeIcon icon={faTrashCan} style={{color: "#ffffff",}}/>
                        </Button>
                }
            </td>
        </tr>
    )
}