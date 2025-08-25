import TopNavbar from "../../component/TopNavbar.tsx";

import AllProducts from "./component/AllProducts.tsx";
import {useEffect, useState} from "react";
import {ProductListDto} from "../../../data/dto/ProductDto.ts";
import * as ProductApi from "../../../api/ProductApi.ts"
import TableLoadingSpinner from "../../component/TableLoadingSpinner.tsx";
import {useNavigate} from "react-router-dom";
import Disclaimer from "../../component/Disclaimer.tsx";
//import mockdata from "./response1.json"

export default function ProductListingPage() {
    const [productList, setProductList]
        = useState<ProductListDto[] | undefined>(undefined)
    const navigate = useNavigate()

    const getProductListDto = async () => {
        // setProductList(mockdata)
        try {
            setProductList(await ProductApi.getAllProductData());
            document.title = "E-shop"
        } catch (err) {
            navigate("/error");
            location.reload()
        }
    }

    useEffect(() => {
        getProductListDto();
    }, [])

    return (
        <>
            <TopNavbar/>
            {
                productList
                    ? <>
                        <AllProducts productList={productList}/>
                        <Disclaimer/>
                    </>
                    : <TableLoadingSpinner/>
            }

        </>
    )
}