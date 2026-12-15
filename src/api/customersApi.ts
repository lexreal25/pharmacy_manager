import {
  Customers,
  CustomerRequest,
  GetCustomerResponse,
} from "../types/customers.type";
import { apiClient } from "./apiClient";

interface CustomersResponse {
  success: boolean;
  message: string;
  data: Customers;
}

export const createCustomerApi = async (
  customer: CustomerRequest,
): Promise<Customers> => {
  try {
    const response = await apiClient<CustomersResponse>(
      "/customers/addCustomer",
      {
        method: "POST",
        body: JSON.stringify(customer),
      },
    );
    return response.data;
  } catch (error) {
    alert(error);
    throw error;
  }
};

export const fetchCustomersApi = async (): Promise<Customers[]> => {
  try {
    const response = await apiClient<GetCustomerResponse>("/customers/all", {
      method: "GET",
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateCustomerApi = async (
  customerId: string,
  customerData: CustomerRequest,
): Promise<Customers> => {
  try {
    const response = await apiClient<CustomersResponse>(
      `/customers/update/${customerId}`,
      {
        method: "PUT",
        body: JSON.stringify(customerData),
      },
    );
    alert(response.message);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getCustomerByContact = async (contact: string) => {
  return apiClient<CustomersResponse>(`/customers/contact/${contact}`, {
    method: "GET",
  });
};
