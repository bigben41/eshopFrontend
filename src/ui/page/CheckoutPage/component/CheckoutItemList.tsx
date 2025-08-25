import {Container, Table} from "react-bootstrap";
import {TransactionDtoItem} from "../../../../data/dto/TransactionDto.ts";
import CheckoutItem from "./CheckoutItem.tsx";

type Props = {
    itemList: TransactionDtoItem[];
}
export default function CheckoutItemList ({itemList}:Props) {
    return(
        <Container className="mt-3">
            <h1>Checkout</h1>
            <Table className="align-middle mt-3">
                <thead>
                <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Unit Price</th>
                    <th>Quantity</th>
                    <th>Sub-Total</th>
                </tr>
                </thead>
                <tbody>
                {
                    itemList.map((item)=>(
                        <CheckoutItem item={item} key={item.tpid}/>
                    ))
                }
                </tbody>
            </Table>
        </Container>
    )
}