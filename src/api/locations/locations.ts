import { apiClient } from "../client";
import {
  Location,
  CreateLocationRequest,
  UpdateLocationRequest,
  FetchLocationsParams,
  FetchLocationsResponse,
  DeleteLocationResponse,
} from "./_types";

// 🔹 CREATE LOCATION
export async function createLocationApi(
  data: CreateLocationRequest
): Promise<Location> {
  return apiClient<Location>("/locations", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// 🔹 FETCH LOCATIONS
export async function getLocationsApi(
  params?: FetchLocationsParams
): Promise<FetchLocationsResponse> {
  const query = new URLSearchParams();

  if (params?.q) query.append("q", params.q);
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.offset) query.append("offset", String(params.offset));
  if (params?.order_by) query.append("order_by", params.order_by);
  if (params?.order_dir) query.append("order_dir", params.order_dir);

  const queryString = query.toString();
  const url = queryString ? `/locations?${queryString}` : "/locations";

  return apiClient<FetchLocationsResponse>(url);
}

// 🔹 GET SINGLE LOCATION
export async function getLocationByIdApi(id: number): Promise<Location> {
  return apiClient<Location>(`/locations/${id}`);
}

// 🔹 UPDATE LOCATION
export async function updateLocationApi(
  id: number,
  data: UpdateLocationRequest
): Promise<Location> {
  return apiClient<Location>(`/locations/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// 🔹 DELETE LOCATION
export async function deleteLocationApi(
  payload: { id?: number; ids?: number[] }
): Promise<DeleteLocationResponse> {
  return apiClient<DeleteLocationResponse>("/locations", {
    method: "DELETE",
    body: JSON.stringify(payload),
  });
}