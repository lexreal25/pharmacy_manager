import { Sales, SalesRequest, SalesResponse } from "../types/sales.type";
import { apiClient } from "./apiClient";



interface GetSalesResponse{
    success: boolean,
    message:"Sales data retrieved",
    data:Sales[]
}


export const createSalesApi = async (
    sales:SalesRequest
):Promise<Sales> => {
    try {
        const response = await apiClient<SalesResponse>(`/sales/add-sales`,{
            method:"POST",
            body:JSON.stringify(sales)
        })
        alert(response.message);
        return response.sales
    } catch (error) {
        throw error;
    }
}

export const getSalesApi = async():Promise<Sales[]> => {
    try {
        const response = await apiClient<GetSalesResponse>("/sales/",{
            method:"GET"
        })
        return response.data
    } catch (error) {
        throw error;
    }
}

export const getSalesByUserApi = async(
    userId:string
):Promise<Sales[]> => {
    try {
        const  response = await apiClient<GetSalesResponse>(`/sales/user/${encodeURIComponent(userId)}`,{
            method:"GET",
            credentials:"include"
        })
        return response.data
    } catch (error) {
        throw error
    }
}