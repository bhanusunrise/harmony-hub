import { apiClient } from "../client";
import {
  Sale,
  CreateSaleRequest,
  CreateSaleResponse,
  FetchSalesResponse,
  DeleteSaleResponse,
  SaleTransaction,
} from "./_types";

/**
 * Create a sale with full payment.
 * Sends the request payload to the backend and returns the created sale data.
 */
export async function createSaleApi(
  data: CreateSaleRequest
): Promise<CreateSaleResponse> {
  return apiClient<CreateSaleResponse>("/billing/create", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Fetch sales with optional query parameters for search, sorting, and pagination.
 * Ensures query parameters are serialized correctly, including zero values.
 */
export async function getSalesApi(params?: {
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: string;
  order_dir?: "asc" | "desc";
}): Promise<FetchSalesResponse> {
  const query = new URLSearchParams();

  if (params) {
    if (params.q) query.append("q", params.q);

    if (params.limit !== undefined)
      query.append("limit", String(params.limit));

    if (params.offset !== undefined)
      query.append("offset", String(params.offset));

    if (params.order_by) query.append("order_by", params.order_by);

    if (params.order_dir)
      query.append("order_dir", params.order_dir);
  }

  const url = query.toString() ? `/billing?${query.toString()}` : "/billing";

  const response = await apiClient<FetchSalesResponse>(url);

  // Backward compatibility: if backend returns array (old behavior)
  if (Array.isArray(response)) {
    return { data: response, count: response.length };
  }

  return response;
}

/**
 * Retrieve a single sale by its identifier.
 */
export async function getSaleByIdApi(id: number): Promise<Sale> {
  return apiClient<Sale>(`/billing/${id}`);
}

/**
 * Retrieve all transactions associated with a specific sale.
 */
export async function getSaleTransactionsApi(
  id: number
): Promise<SaleTransaction[]> {
  return apiClient<SaleTransaction[]>(`/billing/${id}/transactions`);
}

/**
 * Delete a sale by its identifier.
 */
export async function deleteSaleApi(
  id: number
): Promise<DeleteSaleResponse> {
  return apiClient<DeleteSaleResponse>(`/billing/${id}`, {
    method: "DELETE",
  });
}