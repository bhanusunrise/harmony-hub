// 🔹 ACCOUNT (nested)
export interface TransactionAccount {
  id: number;
  name: string;
}

// 🔹 TRANSACTION MODEL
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

// 🔹 CREATE
export interface CreateTransactionRequest {
  from_account_id?: number;
  to_account_id?: number;
  amount: number;
  type: "cash_in" | "cash_out" | "sale_return";
  reference_type?: string;
  reference_id?: number;
  description?: string;
}

// 🔹 FETCH PARAMS
export interface FetchTransactionsParams {
  type?: "cash_in" | "cash_out";
  limit?: number;
  offset?: number;
  order_by?: "created_at" | "amount";
  order_dir?: "asc" | "desc";
}

// 🔹 FETCH RESPONSE
export interface FetchTransactionsResponse {
  count: number;
  data: Transaction[];
}