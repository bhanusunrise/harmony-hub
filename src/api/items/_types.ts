// 🔹 UNIT (nested inside item)
export interface ItemUnit {
  id: number;
  name: string;
  abbravation: string;
}

// 🔹 ITEM MODEL
export interface Item {
  id: number;
  name: string;
  category: string;
  status: string;
  barcode?: string; // ✅ NEW
  unit_id: number;
  created_at: string;
  units?: ItemUnit; // relation
}

// 🔹 CREATE
export interface CreateItemRequest {
  name: string;
  category: string;
  status: string;
  barcode?: string; // ✅ NEW
  unit_id: number;
}

// 🔹 UPDATE
export interface UpdateItemRequest {
  name?: string;
  category?: string;
  status?: string;
  barcode?: string; // ✅ NEW
  unit_id?: number;
}

// 🔹 FETCH PARAMS
export interface FetchItemsParams {
  q?: string;
  barcode?: string; // ✅ NEW (exact search)
  limit?: number;
  offset?: number;
  order_by?: "id" | "name" | "category" | "status" | "created_at";
  order_dir?: "asc" | "desc";
}

// 🔹 FETCH RESPONSE
export interface FetchItemsResponse {
  count: number;
  data: Item[];
}

// 🔹 DELETE RESPONSE
export interface DeleteItemResponse {
  message: string;
}