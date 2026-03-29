// 🔹 INVENTORY MODEL
export interface Inventory {
  id: number;
  item_id: number;
  location_id: number;
  quantity: number;
  created_at: string;
}

// 🔹 ADD / UPSERT REQUEST
export interface AddInventoryRequest {
  item_id: number;
  location_id: number;
  quantity: number;
}

// 🔹 REDUCE REQUEST
export interface ReduceInventoryRequest {
  item_id: number;
  location_id: number;
  quantity: number;
}