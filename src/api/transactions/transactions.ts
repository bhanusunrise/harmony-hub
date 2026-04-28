import { apiClient } from "../client";
import {
  Transaction,
  CreateTransactionRequest,
  FetchTransactionsParams,
  FetchTransactionsResponse,
} from "./_types";

/**
 * Create a new transaction.
 * Supports cash in, cash out, and related transaction types.
 */
export async function createTransactionApi(
  data: CreateTransactionRequest
): Promise<Transaction> {
  return apiClient<Transaction>("/transactions", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Fetch transactions with support for:
 * - Search (q)
 * - Filtering (type)
 * - Sorting (order_by, order_dir)
 * - Pagination (limit, offset)
 *
 * Ensures correct serialization of query parameters,
 * including zero values such as offset = 0.
 */
export async function getTransactionsApi(
  params?: FetchTransactionsParams
): Promise<FetchTransactionsResponse> {
  const query = new URLSearchParams();

  /**
   * Apply search query.
   */
  if (params?.q) {
    query.append("q", params.q);
  }

  /**
   * Apply type filter.
   */
  if (params?.type) {
    query.append("type", params.type);
  }

  /**
   * Apply pagination parameters.
   * Explicit checks ensure that zero values are not skipped.
   */
  if (params?.limit !== undefined) {
    query.append("limit", String(params.limit));
  }

  if (params?.offset !== undefined) {
    query.append("offset", String(params.offset));
  }

  /**
   * Apply sorting parameters.
   */
  if (params?.order_by) {
    query.append("order_by", params.order_by);
  }

  if (params?.order_dir) {
    query.append("order_dir", params.order_dir);
  }

  /**
   * Construct final request URL.
   * If no parameters are provided, fallback to base endpoint.
   */
  const queryString = query.toString();
  const url = queryString ? `/transactions?${queryString}` : "/transactions";

  return apiClient<FetchTransactionsResponse>(url);
}