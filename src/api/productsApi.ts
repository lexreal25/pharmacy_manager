import { ProductRequest,Product } from "../types/product.type";
import { apiClient } from "./apiClient";

interface ProductResponse{
    success:boolean,
    message:string,
    data:Product
}

interface GetProductsResponse{
    success:boolean,
    message:string,
    data:Product[]
}

interface DeleteProductResponse{
    success: boolean,
    message:string
}

export const getProductsApi = async ():Promise<Product[]> => {
    try{
        const response = await apiClient<GetProductsResponse>("/products/all",{
            method:"GET",
        });
        return response.data;
    }
    catch(error){
        throw error;
    }
}
export const createProductApi = async (product: ProductRequest):Promise<Product> =>{
    try{
        const response = await apiClient<ProductResponse>("/products/addProduct",{
            method:"POST",
            body:JSON.stringify(product)
        })
        return response.data;
    }
    catch(error){
        throw error;
    }
}

export const updateProductApi = async(
    productId:string,
    productInfo:ProductRequest
):Promise<Product> => {
    try{
        const response = await apiClient<ProductResponse>(`/products/${productId}`,{
            method:"PUT",
            body:JSON.stringify(productInfo)
        })
        alert(response.message);
        return response.data;
    }
    catch(error){
        throw error
    }
}

export const deleteProduct = async (
    ProductId:string
):Promise<string>=>{
    try{
        const response = await apiClient<DeleteProductResponse>(`/products/${ProductId}`,{
            method:"DELETE",
        })
        return response.message;
    }
    catch(error){
        throw error
    }
}