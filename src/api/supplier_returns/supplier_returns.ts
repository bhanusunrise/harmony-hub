import { apiClient } from "../client";
import {
  CreateSupplierReturnRequest,
  CreateSupplierReturnResponse,
  FetchSupplierReturnsResponse,
  FetchSupplierReturnItemsResponse,
  ApproveSupplierReturnResponse,
  DeleteSupplierReturnResponse,
  SupplierReturnTransaction,
  RefundSupplierReturnRequest,
  RefundSupplierReturnResponse,
} from "./_types";

// 🔹 CREATE
export async function createSupplierReturnApi(
  data: CreateSupplierReturnRequest
): Promise<CreateSupplierReturnResponse> {
  return apiClient<CreateSupplierReturnResponse>("/supplier-returns", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export interface GetSupplierReturnsParams {
  q?: string;
  status?: "pending" | "approved";

  limit?: number;
  offset?: number;

  order_by?: string;
  order_dir?: "asc" | "desc";
}

export async function getSupplierReturnsApi(
  params?: GetSupplierReturnsParams
): Promise<FetchSupplierReturnsResponse> {
  const searchParams = new URLSearchParams();

  if (params?.q) {
    searchParams.set("q", params.q);
  }

  if (params?.status) {
    searchParams.set("status", params.status);
  }

  if (params?.limit !== undefined) {
    searchParams.set("limit", String(params.limit));
  }

  if (params?.offset !== undefined) {
    searchParams.set("offset", String(params.offset));
  }

  if (params?.order_by) {
    searchParams.set("order_by", params.order_by);
  }

  if (params?.order_dir) {
    searchParams.set("order_dir", params.order_dir);
  }

  const queryString = searchParams.toString();

  return apiClient<FetchSupplierReturnsResponse>(
    `/supplier-returns${queryString ? `?${queryString}` : ""}`
  );
}

// 🔹 ITEMS
export async function getSupplierReturnItemsApi(
  id: number
): Promise<FetchSupplierReturnItemsResponse> {
  return apiClient<FetchSupplierReturnItemsResponse>(
    `/supplier-returns/${id}/items`
  );
}

// 🔹 APPROVE
export async function approveSupplierReturnApi(
  id: number
): Promise<ApproveSupplierReturnResponse> {
  return apiClient<ApproveSupplierReturnResponse>(
    `/supplier-returns/${id}/approve`,
    {
      method: "PATCH",
    }
  );
}

// 🔹 DELETE
export async function deleteSupplierReturnApi(
  id: number
): Promise<DeleteSupplierReturnResponse> {
  return apiClient<DeleteSupplierReturnResponse>(
    `/supplier-returns/${id}`,
    {
      method: "DELETE",
    }
  );
}

// 🔹 TRANSACTIONS
export async function getSupplierReturnTransactionsApi(
  id: number
): Promise<SupplierReturnTransaction[]> {
  return apiClient<SupplierReturnTransaction[]>(
    `/supplier-returns/${id}/transactions`
  );
}

// 🔥 NEW: REFUND (IMPORTANT FIX)
export async function refundSupplierReturnApi(
  id: number,
  payload: RefundSupplierReturnRequest
): Promise<RefundSupplierReturnResponse> {
  return apiClient<RefundSupplierReturnResponse>(
    `/supplier-returns/${id}/refund`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    }
  );
}