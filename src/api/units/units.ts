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

// 🔹 FETCH UNITS (list with filters)
export async function getUnitsApi(
  params?: FetchUnitsParams
): Promise<FetchUnitsResponse> {
  const query = new URLSearchParams();

  if (params?.q) query.append("q", params.q);
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.offset) query.append("offset", String(params.offset));
  if (params?.order_by) query.append("order_by", params.order_by);
  if (params?.order_dir) query.append("order_dir", params.order_dir);

  const queryString = query.toString();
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