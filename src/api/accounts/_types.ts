// 🔹 ACCOUNT MODEL
export interface Account {
  id: number;
  name: string;
  type: "cash" | "bank" | "wallet";
  created_at: string;
}

// 🔹 CREATE
export interface CreateAccountRequest {
  name: string;
  type: "cash" | "bank" | "wallet";
}

// 🔹 UPDATE
export interface UpdateAccountRequest {
  name?: string;
  type?: "cash" | "bank" | "wallet";
}

// 🔹 FETCH (query params)
export interface FetchAccountsParams {
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: "id" | "name" | "type" | "created_at";
  order_dir?: "asc" | "desc";
}

// 🔹 FETCH RESPONSE
export interface FetchAccountsResponse {
  count: number;
  data: Account[];
}

// 🔹 DELETE RESPONSE
export interface DeleteAccountResponse {
  message: string;
}