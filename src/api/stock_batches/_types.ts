// 🔹 STOCK BATCH MODEL
export interface StockBatch {
  id: number;
  item_id: number;
  location_id: number;
  quantity_remaining: number;
  purchase_price: number;
  selling_price: number;
  supplier_order_item_id?: number | null; // ✅ NEW
  created_at: string;
}

// 🔹 ADD STOCK (CREATE BATCH)
export interface AddStockBatchRequest {
  item_id: number;
  location_id: number;
  quantity: number;
  purchase_price: number;
  selling_price: number;
  supplier_order_item_id?: number; // ✅ NEW (optional)
}

// 🔹 SELL STOCK (FIFO)
export interface SellStockRequest {
  item_id: number;
  location_id: number;
  quantity: number;
}

// 🔹 USED BATCH (FIFO RESULT)
export interface UsedBatch {
  batch_id: number;
  quantity: number;
  selling_price: number;
  purchase_price: number;
}

// 🔹 SELL RESPONSE
export interface SellStockResponse {
  success: boolean;
  used_batches: UsedBatch[];
}

// 🔹 FETCH PARAMS
export interface FetchStockBatchesParams {
  item_id?: number;
  location_id?: number;
}