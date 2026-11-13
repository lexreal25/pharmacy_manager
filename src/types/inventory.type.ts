export interface Inventory {
  productId: string;
  item: string;
  price: number;
  quantity: number;
  expiryDate: Date;
  description: string;
}
export interface Stock{
  _id:string,
  price:string,
  description:string,
  quantity:string,
  expiryDate:Date,
  supplier:string
  item:string
}
export interface InventoryRequest {
  productId: string;
  price: number;
  quantity: number;
  expiryDate: Date;
  description: string;
}

export interface inventoryUpdateRequest{
  _id:string,
  price:string,
  description:string,
  quantity:string,
  expiryDate:Date,
  supplier:string
}