import { apiClient } from "../client";
import {
  Sale,
  CreateSaleRequest,
  FetchSalesResponse,
  DeleteSaleResponse,
} from "./_types";

// 🔹 CREATE SALE
export async function createSaleApi(
  data: CreateSaleRequest
): Promise<{ sale: Sale; items: any[] }> {
  return apiClient<{ sale: Sale; items: any[] }>("/billing/create", {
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

// 🔹 DELETE SALE
export async function deleteSaleApi(id: number): Promise<DeleteSaleResponse> {
  return apiClient<DeleteSaleResponse>(`/billing/${id}`, {
    method: "DELETE",
  });
}