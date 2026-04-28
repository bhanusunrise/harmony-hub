/**
 * Represents an account associated with a transaction.
 */
export interface TransactionAccount {
  id: number;
  name: string;
}

/**
 * Represents a transaction record returned from the backend.
 */
export interface Transaction {
  id: number;
  from_account_id?: number;
  to_account_id?: number;
  amount: number;
  type: "cash_in" | "cash_out";
  description?: string;
  created_at: string;

  from_account?: TransactionAccount;
  to_account?: TransactionAccount;
}

/**
 * Request payload for creating a new transaction.
 */
export interface CreateTransactionRequest {
  from_account_id?: number;
  to_account_id?: number;
  amount: number;
  type: "cash_in" | "cash_out" | "sale_return";
  reference_type?: string;
  reference_id?: number;
  description?: string;
}

/**
 * Query parameters for fetching transactions.
 * All fields are optional to preserve backward compatibility.
 */
export interface FetchTransactionsParams {
  q?: string;
  type?: "cash_in" | "cash_out";

  limit?: number;
  offset?: number;

  order_by?: "created_at" | "amount";
  order_dir?: "asc" | "desc";
}

/**
 * Response structure for fetching transactions.
 */
export interface FetchTransactionsResponse {
  count: number;
  data: Transaction[];
}