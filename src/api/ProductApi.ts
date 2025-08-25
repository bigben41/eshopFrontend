import axios from "axios";
import {ProductDetailDto, ProductListDto} from "../data/dto/ProductDto.ts";
import getEnvConfig from "../config/EnvConfig.ts";

const baseUrl = getEnvConfig().baseUrl;

export const getAllProductData = async () : Promise<ProductListDto[]> => {
    try {
        const response = await axios.get<ProductListDto[]>
        (`${baseUrl}/public/product`)
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const getProductDetail = async (pid:string):Promise<ProductDetailDto> => {
    try {
        const response = await axios.get<ProductDetailDto>
        (`${baseUrl}/public/product/${pid}`)
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}