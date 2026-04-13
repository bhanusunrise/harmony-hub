// 🔹 STOCK BATCH (nested)
export interface StockBatchItem {
  id: number;
  name: string;
}

export interface StockBatch {
  selling_price: number;
  items?: StockBatchItem;
}

// 🔹 SALE ITEM
export interface SaleItem {
  id: number;
  stock_batch_id: number;
  quantity: number;
  subtotal: number;
  stock_batches?: StockBatch;
}

// 🔹 SALE MODEL
export interface Sale {
  id: number;
  created_at: string;
  customer_name?: string;
  user_id?: number;
  total_amount: number;
  discount: number;
  final_amount: number;
  sale_items?: SaleItem[];
}

// 🔹 TRANSACTION MODEL (🔥 NEW)
export interface SaleTransaction {
  id: number;
  amount: number;
  created_at: string;
  to_account_id?: number;

  accounts?: {
    id: number;
    name: string;
    type: string;
  };
}

// 🔹 CREATE REQUEST (🔥 UPDATED)
export interface CreateSaleItemRequest {
  stock_batch_id: number;
  quantity: number;
}

export interface CreateSaleRequest {
  customer_name?: string;
  user_id?: number;
  discount?: number;

  account_id?: number; // 🔥 REQUIRED FOR PAYMENT

  items: CreateSaleItemRequest[];
}

// 🔹 CREATE RESPONSE (🔥 UPDATED)
export interface CreateSaleResponse {
  success: boolean;
  sale: Sale;
  items: SaleItem[];
  payment: {
    paid: number;
    status: string;
  };
}

// 🔹 FETCH RESPONSE
export interface FetchSalesResponse {
  data: Sale[];
}

// 🔹 DELETE RESPONSE
export interface DeleteSaleResponse {
  message: string;
}