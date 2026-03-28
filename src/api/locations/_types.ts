// 🔹 LOCATION MODEL
export interface Location {
  id: number;
  name: string;
  description?: string | null;
  created_at: string;
}

// 🔹 CREATE
export interface CreateLocationRequest {
  name: string;
  description?: string;
}

// 🔹 UPDATE
export interface UpdateLocationRequest {
  name?: string;
  description?: string | null;
}

// 🔹 FETCH (query params)
export interface FetchLocationsParams {
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: "id" | "name" | "created_at";
  order_dir?: "asc" | "desc";
}

// 🔹 FETCH RESPONSE
export interface FetchLocationsResponse {
  count: number;
  data: Location[];
}

// 🔹 DELETE RESPONSE
export interface DeleteLocationResponse {
  message: string;
}