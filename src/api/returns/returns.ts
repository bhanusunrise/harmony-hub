import { apiClient } from "../client";
import {
  CreateReturnRequest,
  CreateReturnResponse,
  FetchReturnsResponse,
  FetchReturnItemsResponse,
  ApproveReturnResponse,
  DeleteReturnResponse,
  FetchReturnTransactionsResponse,
} from "./_types";

// 🔹 CREATE RETURN
export async function createReturnApi(
  data: CreateReturnRequest
): Promise<CreateReturnResponse> {
  return apiClient<CreateReturnResponse>("/returns", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// 🔹 FETCH ALL RETURNS (ADMIN ONLY)
export async function getReturnsApi(): Promise<FetchReturnsResponse> {
  return apiClient<FetchReturnsResponse>("/returns");
}

// 🔹 FETCH RETURN ITEMS
export async function getReturnItemsApi(
  returnId: number
): Promise<FetchReturnItemsResponse> {
  return apiClient<FetchReturnItemsResponse>(
    `/returns/${returnId}/items`
  );
}

// 🔥 FETCH RETURN TRANSACTIONS (NEW)
export async function getReturnTransactionsApi(
  returnId: number
): Promise<FetchReturnTransactionsResponse> {
  return apiClient<FetchReturnTransactionsResponse>(
    `/returns/${returnId}/transactions`
  );
}

// 🔥 APPROVE RETURN (ADMIN ONLY)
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

// 🔥 DELETE RETURN (ADMIN ONLY)
export async function deleteReturnApi(
  id: number
): Promise<DeleteReturnResponse> {
  return apiClient<DeleteReturnResponse>(`/returns/${id}`, {
    method: "DELETE",
  });
}