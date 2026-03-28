// 🔹 UNIT MODEL
export interface Unit {
  id: number;
  name: string;
  abbravation: string;
  description?: string | null;
  created_at: string;
}

// 🔹 CREATE
export interface CreateUnitRequest {
  name: string;
  abbravation: string;
  description?: string;
}

// 🔹 UPDATE
export interface UpdateUnitRequest {
  name?: string;
  abbravation?: string;
  description?: string | null;
}

// 🔹 FETCH (query params)
export interface FetchUnitsParams {
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: "id" | "name" | "abbravation" | "created_at";
  order_dir?: "asc" | "desc";
}

// 🔹 FETCH RESPONSE
export interface FetchUnitsResponse {
  count: number;
  data: Unit[];
}

// 🔹 DELETE RESPONSE
export interface DeleteUnitResponse {
  message: string;
}