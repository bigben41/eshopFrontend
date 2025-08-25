import {createBrowserRouter} from "react-router-dom";
import ProductListingPage from "../ui/page/ProductListingPage";
import WrongPathErrorPage from "../ui/page/WrongPathErrorPage";
import ProductDetail from "../ui/page/ProductDetailPage";
import ShoppingCartPage from "../ui/page/ShoppingCartPage";
import LoginPage from "../ui/page/LoginPage";
import CheckoutPage from "../ui/page/CheckoutPage";
import ThankyouPage from "../ui/page/ThankyouPage";
import ErrorPage from "../ui/page/ErrorPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <ProductListingPage/>,
        errorElement: <WrongPathErrorPage/>,
    },
    {
        path: "/product/:productId",
        element: <ProductDetail/>
    },
    {
        path: "/shoppingcart",
        element: <ShoppingCartPage/>
    },
    {
        path: "/login",
        element: <LoginPage/>
    },
    {
        path: "/checkout/:transactionId",
        element: <CheckoutPage/>
    },
    // {
    //     path: "/payment",
    //     element: <PaymentPage/>
    // },
    {
        path: "/thankyou/:transactionId",
        element: <ThankyouPage/>
    },
    {
        path: "/error",
        element: <ErrorPage/>,
    }
])