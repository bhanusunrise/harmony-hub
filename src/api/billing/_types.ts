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

// 🔹 CREATE REQUEST
export interface CreateSaleItemRequest {
  stock_batch_id: number;
  quantity: number;
}

export interface CreateSaleRequest {
  customer_name?: string;
  user_id?: number;
  discount?: number;
  items: CreateSaleItemRequest[];
}

// 🔹 FETCH RESPONSE
export interface FetchSalesResponse {
  data: Sale[];
}

// 🔹 DELETE RESPONSE
export interface DeleteSaleResponse {
  message: string;
}