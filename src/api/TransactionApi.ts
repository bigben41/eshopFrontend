import {TransactionDto} from "../data/dto/TransactionDto.ts";
import axios from "axios";
import * as FirebaseAuthService from "../authService/FirebaseAuthService.ts";
import getEnvConfig from "../config/EnvConfig.ts";

const baseUrl = getEnvConfig().baseUrl

const getAuthConfig = async () => {
    const accessToken = await FirebaseAuthService.getAccessToken();
    if (!accessToken) {
        throw new Error();
    }
    return {headers: {Authorization: `Bearer ${accessToken}`}};
}

export async function prepareTransaction():Promise<TransactionDto> {
    try {
        const response = await axios.post<TransactionDto>(
            `${baseUrl}/transaction/prepare`,
            null,
            await getAuthConfig()
        )
        return response.data;
    } catch (err) {
        console.log(err);
        throw err;
    }
}

export async function getTransactionById(transactionId:string):Promise<TransactionDto>{
    try {
        const response = await axios.get<TransactionDto>(
            `${baseUrl}/transaction/${transactionId}`,
            await getAuthConfig()
        )
        return response.data;
    } catch (err) {
        console.log(err);
        throw err;
    }
}

export async function payTransactionById(transactionId:string):Promise<void>{
    try {
        await axios.patch (
            `${baseUrl}/transaction/${transactionId}/pay`,
            null,
            await getAuthConfig()
        );
    } catch (err) {
        console.log(err);
        throw err;
    }
}

export async function finishTransactionById(transactionId:string):Promise<TransactionDto>{
    try {
        const response = await axios.patch<TransactionDto>(
            `${baseUrl}/transaction/${transactionId}/finish`,
            null,
            await getAuthConfig()
        )
        return response.data;
    } catch (err) {
        console.log(err);
        throw err;
    }
}