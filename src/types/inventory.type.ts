export interface Inventory {
  productId: string;
  item: string;
  price: number;
  quantity: number;
  expiryDate: Date;
  description: string;
}

export interface InventoryRequest {
  productId: string;
  price: number;
  quantity: number;
  expiryDate: Date;
  description: string;
}

