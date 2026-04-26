/**
 * Represents a single inventory record.
 */
export interface Inventory {
  id: number;
  item_id: number;
  location_id: number;
  quantity: number;
  created_at: string;

  /**
   * Optional relational data returned by the backend.
   * These fields are included when using the list endpoint.
   */
  items?: {
    id: number;
    name: string;
  };
  locations?: {
    id: number;
    name: string;
  };
}

/**
 * Request payload for adding or updating inventory.
 */
export interface AddInventoryRequest {
  item_id: number;
  location_id: number;
  quantity: number;
}

/**
 * Request payload for reducing inventory quantity.
 */
export interface ReduceInventoryRequest {
  item_id: number;
  location_id: number;
  quantity: number;
}

/**
 * Query parameters for fetching inventory with search, sorting, and pagination.
 */
export interface GetInventoryParams {
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: string;
  order_dir?: "asc" | "desc";
}

/**
 * Standard response format for list endpoints.
 */
export interface InventoryListResponse {
  count: number;
  data: Inventory[];
}