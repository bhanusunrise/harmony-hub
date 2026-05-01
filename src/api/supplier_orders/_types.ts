// 🔹 SUPPLIER
export interface Supplier {
  id: number;
  name: string;
}

// 🔹 UNIT
export interface Unit {
  id: number;
  name: string;
  abbravation: string;
}

// 🔹 ITEM
export interface Item {
  id: number;
  name: string;
  barcode?: string; // 🔥 NEW
  units: Unit;
}

// 🔹 ORDER ITEM
export interface SupplierOrderItem {
  id: number;
  unit_price: number;
  quantity: number;
  items: Item;
}

// 🔹 SUPPLIER ORDER
export interface SupplierOrder {
  id: number;
  created_at: string;
  ordered_data: string;
  expected_date: string;

  total_amount: number;
  status: "pending" | "paid";

  suppliers: Supplier;
  supplier_order_items: SupplierOrderItem[];
}

// 🔥 COMMON ITEM INPUT (REUSABLE)
export interface SupplierOrderItemInput {
  item_id?: number;
  barcode?: string; // 🔥 NEW
  unit_price: number;
  quantity: number;
}

// 🔹 CREATE REQUEST
export interface CreateSupplierOrderRequest {
  supplier_id: number;
  ordered_data: string;
  expected_date: string;

  location_id: number;

  items: SupplierOrderItemInput[]; // 🔥 UPDATED
}

// 🔹 UPDATE REQUEST
export interface UpdateSupplierOrderRequest {
  supplier_id: number;
  ordered_data: string;
  expected_date: string;

  items?: SupplierOrderItemInput[]; // 🔥 UPDATED
}

/**
 * Query parameters for fetching supplier orders.
 * All parameters are optional and preserve backward compatibility.
 */
export interface FetchSupplierOrdersParams {
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: string;
  order_dir?: "asc" | "desc";
}

// 🔹 FETCH RESPONSE
export interface FetchSupplierOrdersResponse {
  count: number;
  data: SupplierOrder[];
}

// 🔹 CREATE RESPONSE
export interface CreateSupplierOrderResponse {
  message: string;
  order_id: number;
}

// 🔹 UPDATE RESPONSE
export interface UpdateSupplierOrderResponse {
  message: string;
}

// 🔹 DELETE RESPONSE
export interface DeleteSupplierOrderResponse {
  message: string;
}

// 🔹 PAY REQUEST
export interface PaySupplierOrderRequest {
  account_id: number;
  amount: number;
}

// 🔹 PAY RESPONSE
export interface PaySupplierOrderResponse {
  message: string;
  remaining?: number;
}

export interface SupplierOrderPayment {
  id: number;
  amount: number;
  created_at: string;
  accounts: {
    id: number;
    name: string;
    type: string;
  };
}