import { apiClient } from "../client";

import {
  InventoryReportResponse,
  FetchInventoryReportParams,
} from "./_types";


// =============================
// 📦 INVENTORY REPORT
// =============================
export async function getInventoryReportApi(
  params?: FetchInventoryReportParams
): Promise<InventoryReportResponse> {
  const query = new URLSearchParams();

  if (params?.location_id) query.append("location_id", String(params.location_id));
  if (params?.item_id) query.append("item_id", String(params.item_id));

  if (params?.low_stock_only !== undefined) {
    query.append("low_stock_only", String(params.low_stock_only));
  }

  const queryString = query.toString();
  const url = queryString
    ? `/reports/inventory?${queryString}`
    : `/reports/inventory`;

  return apiClient<InventoryReportResponse>(url);
}
