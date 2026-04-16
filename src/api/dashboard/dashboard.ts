import { apiClient } from "../client";
import {
  DashboardResponse,
  FetchDashboardParams,
} from "./_types";

// 🔹 FETCH DASHBOARD
export async function getDashboardApi(
  params?: FetchDashboardParams
): Promise<DashboardResponse> {
  const query = new URLSearchParams();

  if (params?.from_date) query.append("from_date", params.from_date);
  if (params?.to_date) query.append("to_date", params.to_date);
  if (params?.limit) query.append("limit", String(params.limit));

  const queryString = query.toString();
  const url = queryString ? `/dashboard?${queryString}` : `/dashboard`;

  return apiClient<DashboardResponse>(url);
}