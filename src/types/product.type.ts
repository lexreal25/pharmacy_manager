export interface Product{
    _id:string,
    item:string,
    description:string,
    weight:number,
    category:string,
    manufacturer:string,
    createdAt:string,
    updatedAt:string,
}

export interface ProductRequest{
    item:string,
    description:string,
    weight:number,
    category:string,
    manufacturer:string,
}
