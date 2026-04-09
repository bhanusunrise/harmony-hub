import { apiClient } from "../client";
import {
  Transaction,
  CreateTransactionRequest,
  FetchTransactionsParams,
  FetchTransactionsResponse,
} from "./_types";

// 🔹 CREATE TRANSACTION (Cash In / Cash Out)
export async function createTransactionApi(
  data: CreateTransactionRequest
): Promise<Transaction> {
  return apiClient<Transaction>("/transactions", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// 🔹 FETCH TRANSACTIONS
export async function getTransactionsApi(
  params?: FetchTransactionsParams
): Promise<FetchTransactionsResponse> {
  const query = new URLSearchParams();

  if (params?.type) query.append("type", params.type);
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.offset) query.append("offset", String(params.offset));
  if (params?.order_by) query.append("order_by", params.order_by);
  if (params?.order_dir) query.append("order_dir", params.order_dir);

  const queryString = query.toString();
  const url = queryString ? `/transactions?${queryString}` : "/transactions";

  return apiClient<FetchTransactionsResponse>(url);
}