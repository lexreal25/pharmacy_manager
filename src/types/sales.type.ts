export interface Sales {
  _id: string;
  productId: string;
  price: number;
  quantity: number;
  discount: number;
  customer: string;
  tax_value: number;
  subtotal: number;
  totalAmount: number;
  user: string;
  createdAt: string;
  updatedAt: string;
}

export interface SalesRequest {
  productId: string;
  customer: string;
  price: number;
  quantity: number;
  discount: number;
  tax_value: number;
}

export interface SalesResponse {
  success: boolean;
  message: string;
  sales: Sales;
}



export interface SaleItemInput {
  inventoryId: string;
  productId: string;
  itemname: string;
  quantity: number;
  price: number;
}

export interface CreateSaleRequest {
  customername: string;
  items: SaleItemInput[];
  discount: number;
  paymentMethod: "Cash" | "Card" | "Mobile Money";
}