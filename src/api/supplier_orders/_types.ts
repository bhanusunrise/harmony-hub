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
  units: Unit;
}

// 🔹 ORDER ITEM
export interface SupplierOrderItem {
  id: number;
  unit_price: number;
  quantity: number;
  items: Item;
}

// 🔹 SUPPLIER ORDER (UPDATED)
export interface SupplierOrder {
  id: number;
  created_at: string;
  ordered_data: string;
  expected_date: string;

  total_amount: number; // ✅ NEW
  status: "pending" | "paid"; // ✅ NEW

  suppliers: Supplier;
  supplier_order_items: SupplierOrderItem[];
}

// 🔹 CREATE REQUEST
export interface CreateSupplierOrderRequest {
  supplier_id: number;
  ordered_data: string;
  expected_date: string;

  location_id: number; // ✅ REQUIRED (for stock)

  items: {
    item_id: number;
    unit_price: number;
    quantity: number;
  }[];
}

// 🔹 UPDATE REQUEST
export interface UpdateSupplierOrderRequest {
  supplier_id: number;
  ordered_data: string;
  expected_date: string;

  items: {
    item_id: number;
    unit_price: number;
    quantity: number;
  }[];
}

// 🔹 FETCH PARAMS
export interface FetchSupplierOrdersParams {
  limit?: number;
  offset?: number;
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

// 🔹 PAY REQUEST (NEW)
export interface PaySupplierOrderRequest {
  account_id: number;
  amount: number;
}

// 🔹 PAY RESPONSE (NEW)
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