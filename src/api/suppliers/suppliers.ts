import { apiClient } from "../client";
import {
  Supplier,
  CreateSupplierRequest,
  UpdateSupplierRequest,
  FetchSuppliersParams,
  FetchSuppliersResponse,
  DeleteSupplierResponse,
} from "./_types";

// Create a new supplier
export async function createSupplierApi(
  data: CreateSupplierRequest
): Promise<Supplier[]> {
  return apiClient<Supplier[]>("/suppliers", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// Fetch suppliers with optional search, sorting, and pagination parameters
export async function getSuppliersApi(
  params?: FetchSuppliersParams
): Promise<FetchSuppliersResponse> {
  const query = new URLSearchParams();

  // Append query parameters only when they are defined
  // Explicit checks ensure that valid values such as 0 are not ignored
  if (params?.q) query.append("q", params.q);

  if (params?.limit !== undefined) {
    query.append("limit", String(params.limit));
  }

  if (params?.offset !== undefined) {
    query.append("offset", String(params.offset));
  }

  if (params?.order_by) {
    query.append("order_by", params.order_by);
  }

  if (params?.order_dir) {
    query.append("order_dir", params.order_dir);
  }

  const queryString = query.toString();
  const url = queryString ? `/suppliers?${queryString}` : "/suppliers";

  return apiClient<FetchSuppliersResponse>(url);
}

// Retrieve a single supplier by id
export async function getSupplierByIdApi(id: number): Promise<Supplier> {
  return apiClient<Supplier>(`/suppliers/${id}`);
}

// Update a supplier by id
export async function updateSupplierApi(
  id: number,
  data: UpdateSupplierRequest
): Promise<Supplier[]> {
  return apiClient<Supplier[]>(`/suppliers/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// Delete supplier(s) using a single id or multiple ids
export async function deleteSupplierApi(
  payload: { id?: number; ids?: number[] }
): Promise<DeleteSupplierResponse> {
  return apiClient<DeleteSupplierResponse>("/suppliers", {
    method: "DELETE",
    body: JSON.stringify(payload),
  });
}