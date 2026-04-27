// Represents a single return item with optional relational data
export interface ReturnItem {
  id: number;
  return_id: number;
  item_id: number;
  stock_batch_id: number;
  quantity: number;
  unit_price: number;
  sale_item_id?: number;
  reason?: string;

  // Related item details
  items?: {
    name: string;
  };

  // Related stock batch details
  stock_batches?: {
    selling_price: number;
  };
}

// Represents a return record with optional relational user data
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

  // Related user details
  users?: {
    name: string;
  };

  // From SQL view
  user_name?: string;
}

// Represents a transaction created for a return
export interface ReturnTransaction {
  id: number;
  amount: number;
  created_at: string;
  from_account_id?: number;

  // Related account details
  accounts?: {
    id: number;
    name: string;
    type: string;
  };
}

// Request payload for creating a return item
export interface CreateReturnItemRequest {
  item_id: number;
  stock_batch_id: number;
  quantity: number;
  unit_price: number;
  sale_item_id?: number;
  reason?: string;
}

// Request payload for creating a return
export interface CreateReturnRequest {
  reference_type?: string;
  reference_id?: number;
  customer_name?: string;
  user_id?: number;
  reason?: string;

  // Account used for refund transaction
  account_id?: number;

  items: CreateReturnItemRequest[];
}

// Response returned after creating a return
export interface CreateReturnResponse {
  success: boolean;
  return_id: number;
  total_amount: number;
  status: "pending" | "approved";
}

// Response returned after approving a return
export interface ApproveReturnResponse {
  message: string;
}

// Response returned after deleting a return
export interface DeleteReturnResponse {
  message: string;
}

// Standard paginated response for returns
export interface FetchReturnsResponse {
  count: number;
  data: Return[];
}

// Response for fetching return items
export type FetchReturnItemsResponse = ReturnItem[];

// Response for fetching return transactions
export type FetchReturnTransactionsResponse = ReturnTransaction[];

// Query parameters for fetching returns
export interface FetchReturnsParams {
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: string;
  order_dir?: "asc" | "desc";
}