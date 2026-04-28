import { apiClient } from "../client";
import {
  Unit,
  CreateUnitRequest,
  UpdateUnitRequest,
  FetchUnitsParams,
  FetchUnitsResponse,
  DeleteUnitResponse,
} from "./_types";

// 🔹 CREATE UNIT
export async function createUnitApi(
  data: CreateUnitRequest
): Promise<Unit[]> {
  return apiClient<Unit[]>("/units", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Builds query string while preserving valid falsy values such as 0.
 */
function buildQuery(params?: FetchUnitsParams): string {
  if (!params) return "";

  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      query.append(key, String(value));
    }
  });

  return query.toString();
}

// 🔹 FETCH UNITS (list with search, sorting, pagination)
export async function getUnitsApi(
  params?: FetchUnitsParams
): Promise<FetchUnitsResponse> {
  const queryString = buildQuery(params);
  const url = queryString ? `/units?${queryString}` : "/units";

  return apiClient<FetchUnitsResponse>(url);
}

// 🔹 GET SINGLE UNIT
export async function getUnitByIdApi(id: number): Promise<Unit> {
  return apiClient<Unit>(`/units/${id}`);
}

// 🔹 UPDATE UNIT
export async function updateUnitApi(
  id: number,
  data: UpdateUnitRequest
): Promise<Unit[]> {
  return apiClient<Unit[]>(`/units/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// 🔹 DELETE UNIT (single or multiple)
export async function deleteUnitApi(
  payload: { id?: number; ids?: number[] }
): Promise<DeleteUnitResponse> {
  return apiClient<DeleteUnitResponse>("/units", {
    method: "DELETE",
    body: JSON.stringify(payload),
  });
}