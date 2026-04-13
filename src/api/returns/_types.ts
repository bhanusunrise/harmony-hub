// 🔹 RETURN ITEM
export interface ReturnItem {
  id: number;
  return_id: number;
  item_id: number;
  stock_batch_id: number;
  quantity: number;
  unit_price: number;
  sale_item_id?: number;
  reason?: string;

  // relations
  items?: {
    name: string;
  };
  stock_batches?: {
    selling_price: number;
  };
}

// 🔹 RETURN MODEL
export interface Return {
  id: number;
  created_at: string;
  reference_type?: string;
  reference_id?: number;
  customer_name?: string;
  user_id?: number;
  total_amount?: number;
  status?: "pending" | "approved";
  reason?: string;

  users?: {
    name: string;
  };
}

// 🔥 RETURN TRANSACTION
export interface ReturnTransaction {
  id: number;
  amount: number;
  created_at: string;
  from_account_id?: number;

  accounts?: {
    id: number;
    name: string;
    type: string;
  };
}

// 🔹 CREATE RETURN ITEM
export interface CreateReturnItemRequest {
  item_id: number;
  stock_batch_id: number;
  quantity: number;
  unit_price: number;
  sale_item_id?: number;
  reason?: string;
}

// 🔹 CREATE RETURN
export interface CreateReturnRequest {
  reference_type?: string;
  reference_id?: number;
  customer_name?: string;
  user_id?: number;
  reason?: string;

  account_id?: number; // 🔥 IMPORTANT (refund source)

  items: CreateReturnItemRequest[];
}

// 🔹 CREATE RESPONSE
export interface CreateReturnResponse {
  success: boolean;
  return_id: number;
  total_amount: number;
  status: "pending" | "approved";
}

// 🔥 APPROVE RESPONSE
export interface ApproveReturnResponse {
  message: string;
}

// 🔥 DELETE RESPONSE
export interface DeleteReturnResponse {
  message: string;
}

// 🔹 FETCH RETURNS RESPONSE
export type FetchReturnsResponse = Return[];

// 🔹 FETCH RETURN ITEMS RESPONSE
export type FetchReturnItemsResponse = ReturnItem[];

// 🔥 FETCH RETURN TRANSACTIONS RESPONSE
export type FetchReturnTransactionsResponse = ReturnTransaction[];