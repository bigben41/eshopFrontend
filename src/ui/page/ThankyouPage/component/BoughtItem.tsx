import {TransactionDtoItem} from "../../../../data/dto/TransactionDto.ts";

type Props = {
    item : TransactionDtoItem
}

export default function BoughtItem({item}:Props){
    return(
        <tr>
            <td style={{background:"RGB(204,255,255,0.8)"}}><img src={item.product.image_url} height="100"/></td>
            <td style={{background:"RGB(204,255,255,0.8)"}}>{item.product.name}</td>
            <td style={{background:"RGB(204,255,255,0.8)"}}>{item.quantity}</td>
        </tr>
    )
}