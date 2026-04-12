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

// 🔹 FETCH ALL
export async function getSupplierReturnsApi(): Promise<FetchSupplierReturnsResponse> {
  return apiClient<FetchSupplierReturnsResponse>("/supplier-returns");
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