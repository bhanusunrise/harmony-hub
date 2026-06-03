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
  
  if (params?.low_stock_only !== undefined) {
    query.append("low_stock_only", String(params.low_stock_only));
  }

  const queryString = query.toString();
  const url = queryString
    ? `/reports/inventory?${queryString}`
    : `/reports/inventory`;

  console.log("Fetching inventory report with URL:", url);


  return apiClient<InventoryReportResponse>(url);
}
