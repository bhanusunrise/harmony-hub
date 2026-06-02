// 🔹 SUPPLIER RETURN ITEM
export interface SupplierReturnItem {
  id: number;
  supplier_return_id: number;

  item_id: number;
  supplier_order_item_id: number;

  stock_batch_id?: number;

  quantity: number;
  unit_price: number;

  reason?: string;

  items?: {
    name: string;
  };
  stock_batches?: {
    selling_price: number;
  };
}

// 🔹 SUPPLIER RETURN
export interface SupplierReturn {
  id: number;
  created_at: string;

  supplier_order_id: number;
  supplier_id?: number;

  total_amount?: number;

  status?: "pending" | "approved";
  reason?: string;

  users?: {
    name: string;
  };
}

// 🔹 CREATE ITEM
export interface CreateSupplierReturnItemRequest {
  item_id: number;
  supplier_order_item_id: number;
  stock_batch_id?: number;
  quantity: number;
  unit_price: number;
  reason?: string;
}

// 🔹 CREATE REQUEST
export interface CreateSupplierReturnRequest {
  supplier_order_id: number;
  supplier_id?: number;

  reason?: string;

  items: CreateSupplierReturnItemRequest[];
}

// 🔹 CREATE RESPONSE
export interface CreateSupplierReturnResponse {
  success: boolean;
  supplier_return_id: number;
  total_amount: number;
  status: "pending" | "approved";
}

// 🔹 APPROVE RESPONSE
export interface ApproveSupplierReturnResponse {
  message: string;
}

// 🔹 DELETE RESPONSE
export interface DeleteSupplierReturnResponse {
  message: string;
}

// 🔹 ITEMS
export type FetchSupplierReturnItemsResponse = SupplierReturnItem[];

// 🔹 TRANSACTION
export interface SupplierReturnTransaction {
  id: number;
  amount: number;
  created_at: string;

  accounts: {
    id: number;
    name: string;
    type: string;
  } | null;
}

// 🔥 NEW: REFUND REQUEST
export interface RefundSupplierReturnRequest {
  account_id: number;
  amount: number;
}

// 🔥 NEW: REFUND RESPONSE
export interface RefundSupplierReturnResponse {
  message: string;
}

/**
 * Supplier return list item returned from supplier_returns_view.
 */
export interface SupplierReturnView {
  id: number;
  created_at: string;

  supplier_order_id: number;
  supplier_id: number;

  supplier_name: string;

  total_amount: number;

  status: "pending" | "approved";

  reason: string | null;
}

/**
 * Response returned by fetchSupplierReturns().
 */
export interface FetchSupplierReturnsResponse {
  count: number;
  data: SupplierReturnView[];
}