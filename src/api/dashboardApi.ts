import { apiClient } from "./apiClient";

const fetchAllSalesApi = async () => {
    try{
        const response = await apiClient("/dashboard/sales",{
            method:'GET'
        })
        return response;
    }catch(error){
        throw error;
    }
}