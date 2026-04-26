import { apiClient } from "../client";
import {
  Location,
  CreateLocationRequest,
  UpdateLocationRequest,
  FetchLocationsParams,
  FetchLocationsResponse,
  DeleteLocationResponse,
} from "./_types";

/**
 * Description: Create a new location.
 */
export async function createLocationApi(
  data: CreateLocationRequest
): Promise<Location> {
  return apiClient<Location>("/locations", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Description: Fetch locations with optional search, sorting, and pagination.
 * Notes:
 * - Preserves 0 values using explicit undefined checks.
 * - Maintains backward compatibility when params are not provided.
 */
export async function getLocationsApi(
  params?: FetchLocationsParams
): Promise<FetchLocationsResponse> {
  const query = new URLSearchParams();

  if (params?.q) query.append("q", params.q);
  if (params?.limit !== undefined)
    query.append("limit", String(params.limit));
  if (params?.offset !== undefined)
    query.append("offset", String(params.offset));
  if (params?.order_by) query.append("order_by", params.order_by);
  if (params?.order_dir) query.append("order_dir", params.order_dir);

  const queryString = query.toString();
  const url = queryString ? `/locations?${queryString}` : "/locations";

  return apiClient<FetchLocationsResponse>(url);
}

/**
 * Description: Fetch a single location by ID.
 */
export async function getLocationByIdApi(id: number): Promise<Location> {
  return apiClient<Location>(`/locations/${id}`);
}

/**
 * Description: Update a location.
 * Notes: Only provided fields will be updated.
 */
export async function updateLocationApi(
  id: number,
  data: UpdateLocationRequest
): Promise<Location> {
  return apiClient<Location>(`/locations/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

/**
 * Description: Delete one or multiple locations.
 * Notes:
 * - Supports single (id) and bulk (ids[]) deletion.
 */
export async function deleteLocationApi(
  payload: { id?: number; ids?: number[] }
): Promise<DeleteLocationResponse> {
  return apiClient<DeleteLocationResponse>("/locations", {
    method: "DELETE",
    body: JSON.stringify(payload),
  });
}