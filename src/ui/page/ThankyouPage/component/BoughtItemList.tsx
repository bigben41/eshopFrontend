import {Container, Table} from "react-bootstrap";
import {TransactionDtoItem} from "../../../../data/dto/TransactionDto.ts";
import BoughtItem from "./BoughtItem.tsx";

type Props = {
    itemList: TransactionDtoItem[];
}
export default function BoughtItemList ({itemList}:Props) {
    return(
        <Container className="mt-3 d-flex justify-content-center">
            <Table style={{width:400}} className="align-middle mt-3">
                <thead>
                <tr >
                    <th style={{background:"RGB(204,255,255,0.8)"}}></th>
                    <th style={{background:"RGB(204,255,255,0.8)"}}>Name</th>
                    <th style={{background:"RGB(204,255,255,0.8)"}}>Quantity</th>
                </tr>
                </thead>
                <tbody>
                {
                    itemList.map((item)=>(
                        <BoughtItem item={item} key={item.tpid}/>
                    ))
                }
                </tbody>
            </Table>
        </Container>
    )
}