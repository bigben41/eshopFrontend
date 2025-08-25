import {Toast} from "react-bootstrap";

type Props = {
    showToast: boolean;
    setShowToast: (showToast: boolean) => void
}

export default function AddedToCartToast({showToast,setShowToast}:Props){
    const toggleShowToast = () => setShowToast(!showToast);

    return(
        <Toast onClose={toggleShowToast}
               show={showToast}
               delay={3000}
               autohide
               style={{
                   position:"absolute",
                   bottom:"24px",
                   right:"24px"
               }}
        >
            <Toast.Body>Added Successful!</Toast.Body>
        </Toast>
    )
}