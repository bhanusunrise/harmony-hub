import { apiClient } from "../client";
import {
  Inventory,
  AddInventoryRequest,
  ReduceInventoryRequest,
  GetInventoryParams,
  InventoryListResponse,
} from "./_types";

/**
 * Add or update inventory for a given item and location.
 * If the record exists, the quantity is increased.
 */
export async function addInventoryApi(
  data: AddInventoryRequest
): Promise<Inventory> {
  return apiClient<Inventory>("/inventory/add", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Reduce inventory quantity for a given item and location.
 * Throws an error if the available quantity is insufficient.
 */
export async function reduceInventoryApi(
  data: ReduceInventoryRequest
): Promise<Inventory> {
  return apiClient<Inventory>("/inventory/reduce", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Fetch inventory records with optional search, sorting, and pagination.
 * If no parameters are provided, default backend behavior is preserved.
 */
export async function getInventoryApi(
  params?: GetInventoryParams
): Promise<InventoryListResponse> {
  const query = buildQueryString(params);

  return apiClient<InventoryListResponse>(
    `/inventory${query ? `?${query}` : ""}`
  );
}

/**
 * Build a query string from parameters while preserving valid zero values.
 */
function buildQueryString(params?: GetInventoryParams): string {
  if (!params) return "";

  const searchParams = new URLSearchParams();

  if (params.q) searchParams.append("q", params.q);

  if (params.limit !== undefined) {
    searchParams.append("limit", String(params.limit));
  }

  if (params.offset !== undefined) {
    searchParams.append("offset", String(params.offset));
  }

  if (params.order_by) {
    searchParams.append("order_by", params.order_by);
  }

  if (params.order_dir) {
    searchParams.append("order_dir", params.order_dir);
  }

  return searchParams.toString();
}