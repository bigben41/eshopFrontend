import {Button, Container, Navbar, Spinner, Stack} from "react-bootstrap";
import {useNavigate} from "react-router-dom";
import {useContext, useState} from "react";
import {LoginUserContext} from "../../App.tsx";
import {faCartShopping} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import * as FirebaseAuthService from "../../authService/FirebaseAuthService.ts"
import ShoppingCartOffCanvas from "./ShoppingCartOffCanvas.tsx";


export default function TopNavbar() {
    const loginUser = useContext(LoginUserContext);

    const navigate = useNavigate();

    const [show, setShow] = useState<boolean>(false);

    const handleClose = () => setShow(false);

    //const handleShow = () => setShow(true);

    const renderLoginContainer = () => {
        if (loginUser) {
            return (
                <Stack direction="horizontal" gap={2}>
                    <div style={{color:'white', userSelect:'none'}}>
                        {loginUser.email}
                    </div>
                    <Button variant="info"
                            onClick={() => setShow(true)}
                    >
                        <FontAwesomeIcon icon={faCartShopping} beat style={{color: "#ffffff",}}/>
                    </Button>
                    <Button variant="danger"
                            onClick={() => {
                                FirebaseAuthService.handleSignOut()
                            }}
                    >
                        Logout
                    </Button>
                </Stack>
            ) //Optional: useModals
        } else if (loginUser === null) {
            return (
                <Button
                    onClick={() => {
                        navigate("/login")
                    }}
                    variant="info">
                    Login
                </Button>
            )
        } else {
            return (
                <>
                    <Spinner animation="border" variant="info"/>
                </>
            )
        }
    }

    return (
        <>
            <ShoppingCartOffCanvas show={show} handleClose={handleClose}/>

            <Navbar style={{background:"black"}} data-bs-theme="dark" expand="sm">
                <Container>
                    <img className="me-3" style={{height:'40px', userSelect:"none"}} src="/public/image/twentyfiveth.png"/>
                    <Navbar.Brand
                        onClick={() => {
                            navigate("/")
                        }}
                        style={{cursor: "pointer", userSelect:'none'}}>YU-GI-OH Card Shop</Navbar.Brand>
                    <Navbar.Toggle/>
                    <Navbar.Collapse className="justify-content-end" >
                        {renderLoginContainer()}
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    )
}