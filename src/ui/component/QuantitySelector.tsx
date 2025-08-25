import {Button} from "react-bootstrap";

type Props = {
    quantity: number,
    handleMinus: ()=>void,
    handlePlus: ()=>void
}
export default function QuantitySelector({quantity, handleMinus, handlePlus}:Props){

    return(
        <div className="d-flex">
            <Button style={{
                width:40,
                height:40
            }}
                onClick={handleMinus}>
                -
            </Button >
            <div className="d-flex justify-content-center align-items-center" style={{
                width:40,
                height:40,
                fontSize:24,
                fontWeight:"bolder"

            }}>
                {quantity}
            </div>
            <Button style={{
                width:40,
                height:40
            }}
                onClick={handlePlus}>
                +
            </Button>
        </div>
    )
}