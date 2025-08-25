import TopNavbar from "../../component/TopNavbar.tsx";
import {useContext, useEffect, useState} from "react";
import * as FirebaseAuthService from "../../../authService/FirebaseAuthService.ts"
import {Button, Container, Form} from "react-bootstrap";
import {useNavigate} from "react-router-dom";
import {LoginUserContext} from "../../../App.tsx";


export default function LoginPage() {
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [isLoginFailed, setIsLoginFailed] = useState<boolean>(false)

    const loginUser = useContext(LoginUserContext);

    const nevigate = useNavigate();

    const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value)
    }

    const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(event.target.value)
    }

    const handleSubmit = async (event:React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        console.log("email", email)
        console.log("password", password)
        const loginResult = await FirebaseAuthService.handleSignInWithEmailAndPassword(email, password)
        if (loginResult){
            nevigate(-1);
        } else {
            setIsLoginFailed(true);
            setTimeout(()=>
                {setIsLoginFailed(false)}
                ,2000
            )
        }
    }

    useEffect(() => {
        document.title = "Login"
        if(loginUser){
            nevigate("/");
        }
    }, [loginUser]);

    return (
        <>
            <TopNavbar/>
            <Container className="d-flex justify-content-center">
                <Form
                    onSubmit={handleSubmit}
                    className="mt-5" style={{borderRadius: 20, padding: 24, width: 500, border: "2px solid"}}>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="Enter email"
                            onChange={handleEmailChange}
                            value={email}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Password"
                            onChange={handlePasswordChange}
                            value={password}
                        />
                    </Form.Group>
                    {
                        isLoginFailed && <p style={{color:"red"}}>login failed</p>
                    }
                    <Button variant="primary" type="submit" >
                        Login
                    </Button>
                </Form>
            </Container>
        </>
    )
}