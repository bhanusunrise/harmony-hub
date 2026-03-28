import { apiClient } from "../client";
import {
  Supplier,
  CreateSupplierRequest,
  UpdateSupplierRequest,
  FetchSuppliersParams,
  FetchSuppliersResponse,
  DeleteSupplierResponse,
} from "./_types";

// 🔹 CREATE SUPPLIER
export async function createSupplierApi(
  data: CreateSupplierRequest
): Promise<Supplier[]> {
  return apiClient<Supplier[]>("/suppliers", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// 🔹 FETCH SUPPLIERS (list with filters)
export async function getSuppliersApi(
  params?: FetchSuppliersParams
): Promise<FetchSuppliersResponse> {
  const query = new URLSearchParams();

  if (params?.q) query.append("q", params.q);
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.offset) query.append("offset", String(params.offset));
  if (params?.order_by) query.append("order_by", params.order_by);
  if (params?.order_dir) query.append("order_dir", params.order_dir);

  const queryString = query.toString();
  const url = queryString ? `/suppliers?${queryString}` : "/suppliers";

  return apiClient<FetchSuppliersResponse>(url);
}

// 🔹 GET SINGLE SUPPLIER
export async function getSupplierByIdApi(id: number): Promise<Supplier> {
  return apiClient<Supplier>(`/suppliers/${id}`);
}

// 🔹 UPDATE SUPPLIER
export async function updateSupplierApi(
  id: number,
  data: UpdateSupplierRequest
): Promise<Supplier[]> {
  return apiClient<Supplier[]>(`/suppliers/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// 🔹 DELETE SUPPLIER (single / multiple)
export async function deleteSupplierApi(
  payload: { id?: number; ids?: number[] }
): Promise<DeleteSupplierResponse> {
  return apiClient<DeleteSupplierResponse>("/suppliers", {
    method: "DELETE",
    body: JSON.stringify(payload),
  });
}