import { Sales, SalesRequest, SalesResponse } from "../types/sales.type";
import { apiClient } from "./apiClient";



interface GetSalesResponse{
    success: boolean,
    message:"Sales data retrieved",
    sales:Sales[]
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