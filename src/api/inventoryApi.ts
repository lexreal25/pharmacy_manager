import {
  Inventory,
  InventoryRequest,
  inventoryUpdateRequest,
} from "../types/inventory.type";
import { apiClient } from "./apiClient";

interface InventoryResponse {
  success: boolean;
  message: string;
  data: Inventory;
}

interface GetInventoryResponse {
  success: boolean;
  message: string;
  data: Inventory[];
}
export const createInventoryApi = async (
  inventory: InventoryRequest,
): Promise<Inventory> => {
  try {
    const response = await apiClient<InventoryResponse>(
      "/inventory/add-inventory",
      {
        method: "POST",
        body: JSON.stringify(inventory),
      },
    );
    alert(response.message);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getInventoryApi = async () => {
  try {
    const response = await apiClient<GetInventoryResponse>("/inventory/stock", {
      method: "GET",
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateInventoryApi = async (
  productId: string,
  productInfo: inventoryUpdateRequest,
) => {
  try {
    const response = await apiClient<InventoryResponse>(
      `/inventory/${productId}`,
      {
        method: "PATCH",
        body: JSON.stringify(productInfo),
      },
    );
    alert(response.message);
    return response;
  } catch (error) {
    throw error;
  }
};
