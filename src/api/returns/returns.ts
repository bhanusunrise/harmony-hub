import { apiClient } from "../client";
import {
  CreateReturnRequest,
  CreateReturnResponse,
  FetchReturnsResponse,
  FetchReturnItemsResponse,
} from "./_types";

/**
 * 🔹 CREATE RETURN (any authenticated user)
 */
export async function createReturnApi(
  data: CreateReturnRequest
): Promise<CreateReturnResponse> {
  return apiClient<CreateReturnResponse>("/returns", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * 🔹 FETCH ALL RETURNS (ADMIN ONLY)
 */
export async function getReturnsApi(): Promise<FetchReturnsResponse> {
  return apiClient<FetchReturnsResponse>("/returns");
}

/**
 * 🔹 FETCH RETURN ITEMS (ADMIN ONLY)
 */
export async function getReturnItemsApi(
  returnId: number
): Promise<FetchReturnItemsResponse> {
  return apiClient<FetchReturnItemsResponse>(
    `/returns/${returnId}/items`
  );
}