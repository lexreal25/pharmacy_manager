import { Inventory, InventoryRequest } from "../types/inventory.type";
import { apiClient } from "./apiClient";

interface InventoryResponse{
    success: boolean,
    message:string,
    data:Inventory
}

interface GetInventoryResponse{
    success:boolean,
    message:string,
    data:Inventory[]
}
export const createInventoryApi = async(inventory:InventoryRequest):Promise<Inventory> => {
    try {
        const response = await apiClient<InventoryResponse>("/inventory/add-inventory",{
            method:"POST",
            body:JSON.stringify(inventory)
        })
        alert(response.message);
        return response.data
    } catch (error) {
       throw error;
    }
}

export const getInventoryApi = async() => {
    try {
        const response = await apiClient<GetInventoryResponse>("/inventory/stock",{
            method:"GET",
        })
        return response.data
    } catch (error) {
        throw error;
    }
}

