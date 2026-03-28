// 🔹 SUPPLIER MODEL
export interface Supplier {
  id: number;
  name: string;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  created_at: string;
}

// 🔹 CREATE
export interface CreateSupplierRequest {
  name: string;
  email?: string;
  phone?: string;
  address?: string;
}

// 🔹 UPDATE
export interface UpdateSupplierRequest {
  name?: string;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
}

// 🔹 FETCH (query params)
export interface FetchSuppliersParams {
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: "id" | "name" | "email" | "created_at";
  order_dir?: "asc" | "desc";
}

// 🔹 FETCH RESPONSE
export interface FetchSuppliersResponse {
  count: number;
  data: Supplier[];
}

// 🔹 DELETE RESPONSE
export interface DeleteSupplierResponse {
  message: string;
}