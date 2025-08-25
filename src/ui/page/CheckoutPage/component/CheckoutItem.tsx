import {TransactionDtoItem} from "../../../../data/dto/TransactionDto.ts";

type Props = {
    item: TransactionDtoItem
}

export default function CheckoutItem ({item}:Props) {
    return(
        <tr>
            <td><img src={item.product.image_url} height="120"/></td>
            <td style={{fontSize:'18px'}}>{item.product.name}</td>
            <td style={{fontSize:'18px'}}>{item.product.price}</td>
            <td style={{fontSize:'18px'}}>{item.quantity}</td>
            <td style={{fontSize:'18px'}}>{item.product.price * item.quantity}</td>
        </tr>
    )
}