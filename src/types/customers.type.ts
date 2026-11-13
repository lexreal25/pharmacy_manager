export interface Customers{
    _id:string,
    name:string,
    address:string,
    email:string,
    contact:string,
    createdAt:Date,
    updatedAt:Date
}
export interface CustomerRequest{
    name:string,
    address:string,
    email:string,
    contact:string
}
export interface GetCustomerResponse{
    success:boolean,
    message:string,
    data:Customers[]
}
export interface CustomerResponse{
    success:boolean,
    message:string,
    data:Customers
}