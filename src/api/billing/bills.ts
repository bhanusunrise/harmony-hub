import { apiClient } from "../client";
import {
  Sale,
  CreateSaleRequest,
  CreateSaleResponse,
  FetchSalesResponse,
  DeleteSaleResponse,
  SaleTransaction,
} from "./_types";

// 🔥 CREATE SALE (FULL PAYMENT)
export async function createSaleApi(
  data: CreateSaleRequest
): Promise<CreateSaleResponse> {
  return apiClient<CreateSaleResponse>("/billing/create", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// 🔹 FETCH SALES
export async function getSalesApi(): Promise<FetchSalesResponse> {
  const data = await apiClient<Sale[]>("/billing");
  return { data };
}

// 🔹 GET SINGLE SALE
export async function getSaleByIdApi(id: number): Promise<Sale> {
  return apiClient<Sale>(`/billing/${id}`);
}

// 🔥 GET SALE TRANSACTIONS (NEW)
export async function getSaleTransactionsApi(
  id: number
): Promise<SaleTransaction[]> {
  return apiClient<SaleTransaction[]>(`/billing/${id}/transactions`);
}

// 🔹 DELETE SALE
export async function deleteSaleApi(
  id: number
): Promise<DeleteSaleResponse> {
  return apiClient<DeleteSaleResponse>(`/billing/${id}`, {
    method: "DELETE",
  });
}