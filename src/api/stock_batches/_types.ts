// 🔹 STOCK BATCH MODEL
export interface StockBatch {
  id: number;
  item_id: number;
  location_id: number;
  quantity_remaining: number;
  purchase_price: number;
  selling_price: number;
  supplier_order_item_id?: number | null;
  created_at: string;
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

// 🔹 REDUCE STOCK (NEW - PURE STOCK REDUCTION)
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

// 🔹 REDUCE RESPONSE (NEW)
export interface ReduceStockResponse {
  success: boolean;
  used_batches: {
    batch_id: number;
    quantity: number;
  }[];
}

// 🔹 GROUPED STOCK RESPONSE (NEW)
export interface GroupedStock {
  selling_price: number;
  total_quantity: number;
  batches: StockBatch[];
}

// 🔹 FETCH PARAMS
export interface FetchStockBatchesParams {
  item_id?: number;
  location_id?: number;
}

// 🔹 GROUPED FETCH PARAMS (NEW)
export interface FetchGroupedStockParams {
  item_id: number;
  location_id?: number;
}

// 🔥 NEW: FETCH BY BARCODE PARAMS
export interface FetchStockByBarcodeParams {
  barcode: string;
  location_id?: number;
}