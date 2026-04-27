import { apiClient } from "../client";
import {
  CreateReturnRequest,
  CreateReturnResponse,
  FetchReturnsResponse,
  FetchReturnItemsResponse,
  ApproveReturnResponse,
  DeleteReturnResponse,
  FetchReturnTransactionsResponse,
  FetchReturnsParams,
} from "./_types";

// Create a new return
export async function createReturnApi(
  data: CreateReturnRequest
): Promise<CreateReturnResponse> {
  return apiClient<CreateReturnResponse>("/returns", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// Fetch all returns with optional search, sorting, and pagination
export async function getReturnsApi(
  params?: FetchReturnsParams
): Promise<FetchReturnsResponse> {
  const query = new URLSearchParams();

  if (params) {
    if (params.q) query.append("q", params.q);

    // Important: allow 0 values for pagination
    if (params.limit !== undefined)
      query.append("limit", String(params.limit));

    if (params.offset !== undefined)
      query.append("offset", String(params.offset));

    if (params.order_by)
      query.append("order_by", params.order_by);

    if (params.order_dir)
      query.append("order_dir", params.order_dir);
  }

  const queryString = query.toString();
  const url = queryString ? `/returns?${queryString}` : "/returns";

  return apiClient<FetchReturnsResponse>(url);
}

// Fetch items belonging to a specific return
export async function getReturnItemsApi(
  returnId: number
): Promise<FetchReturnItemsResponse> {
  return apiClient<FetchReturnItemsResponse>(
    `/returns/${returnId}/items`
  );
}

// Fetch transactions related to a return
export async function getReturnTransactionsApi(
  returnId: number
): Promise<FetchReturnTransactionsResponse> {
  return apiClient<FetchReturnTransactionsResponse>(
    `/returns/${returnId}/transactions`
  );
}

// Approve a return
export async function approveReturnApi(
  id: number
): Promise<ApproveReturnResponse> {
  return apiClient<ApproveReturnResponse>(
    `/returns/${id}/approve`,
    {
      method: "PATCH",
    }
  );
}

// Delete a return
export async function deleteReturnApi(
  id: number
): Promise<DeleteReturnResponse> {
  return apiClient<DeleteReturnResponse>(`/returns/${id}`, {
    method: "DELETE",
  });
}