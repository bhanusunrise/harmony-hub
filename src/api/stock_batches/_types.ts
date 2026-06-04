// 🔹 STOCK BATCH MODEL
export interface StockBatch {
  id?: number;        
  batch_id?: number;  

  item_id: number;
  location_id: number;
  quantity_remaining: number;
  purchase_price: number;
  selling_price: number;
  supplier_order_item_id?: number | null;
  created_at: string;
}

// 🔹 STANDARD LIST RESPONSE (NEW)
export interface StockBatchListResponse {
  count: number;
  data: StockBatch[];
}

// 🔹 ADD STOCK (CREATE BATCH)
export interface AddStockBatchRequest {
  item_id: number;
  location_id: number;
  quantity: number;
  purchase_price: number;
  selling_price: number;
  supplier_order_item_id?: number;
}

// 🔹 SELL STOCK (FIFO)
export interface SellStockRequest {
  item_id: number;
  location_id: number;
  quantity: number;
}

// 🔹 REDUCE STOCK (PURE STOCK REDUCTION)
export interface ReduceStockRequest {
  item_id: number;
  location_id: number;
  quantity: number;
}

// 🔹 USED BATCH
export interface UsedBatch {
  batch_id: number;
  quantity: number;
  selling_price?: number;
  purchase_price?: number;
}

// 🔹 SELL RESPONSE
export interface SellStockResponse {
  success: boolean;
  used_batches: UsedBatch[];
}

// 🔹 REDUCE RESPONSE
export interface ReduceStockResponse {
  success: boolean;
  used_batches: {
    batch_id: number;
    quantity: number;
  }[];
}

// 🔹 GROUPED STOCK RESPONSE
export interface GroupedStock {
  selling_price: number;
  total_quantity: number;
  batches: StockBatch[];
}

// 🔹 FETCH PARAMS (UPDATED)
export interface FetchStockBatchesParams {
  item_id?: number;
  location_id?: number;
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: string;
  order_dir?: "asc" | "desc";
}

// 🔹 GROUPED FETCH PARAMS
export interface FetchGroupedStockParams {
  item_id: number;
  location_id?: number;
}

// 🔹 FETCH BY BARCODE PARAMS (UPDATED)
export interface FetchStockByBarcodeParams {
  barcode: string;
  location_id?: number;
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: string;
  order_dir?: "asc" | "desc";
}

export interface BatchedItem {
  item_id: number;
  item_name: string;
  total_quantity: number;
  batch_count: number;
  batches: StockBatch[];
}

export interface BatchedItemsListResponse {
  count: number;
  data: BatchedItem[];
}

export interface FetchBatchedItemsParams {
  item_id?: number;
  location_id?: number;
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: string;
  order_dir?: "asc" | "desc";
}