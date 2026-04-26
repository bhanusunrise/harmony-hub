/**
 * Description: Location entity and API-related type definitions.
 * Notes: Shared across API layer and hooks to maintain type consistency.
 */

// Location model
export interface Location {
  id: number;
  name: string;
  description?: string | null;
  created_at: string;
}

/**
 * Description: Request payload for creating a location.
 */
export interface CreateLocationRequest {
  name: string;
  description?: string;
}

/**
 * Description: Request payload for updating a location.
 * Notes: Only provided fields will be updated.
 */
export interface UpdateLocationRequest {
  name?: string;
  description?: string | null;
}

/**
 * Description: Query parameters for fetching locations.
 * Notes:
 * - Supports search, sorting, and pagination.
 * - All fields are optional to maintain backward compatibility.
 */
export interface FetchLocationsParams {
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: "id" | "name" | "created_at";
  order_dir?: "asc" | "desc";
}

/**
 * Description: Response structure for fetching locations.
 */
export interface FetchLocationsResponse {
  count: number;
  data: Location[];
}

/**
 * Description: Response structure for deleting locations.
 */
export interface DeleteLocationResponse {
  message: string;
}