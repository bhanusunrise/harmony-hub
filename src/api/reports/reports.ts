import { apiClient } from "../client";

import {
  SalesReportResponse,
  InventoryReportResponse,
  FinancialReportResponse,

  FetchSalesReportParams,
  FetchInventoryReportParams,
  FetchFinancialReportParams,
} from "./_types";

// =============================
// 📊 SALES REPORT
// =============================
export async function getSalesReportApi(
  params?: FetchSalesReportParams
): Promise<SalesReportResponse> {
  const query = new URLSearchParams();

  if (params?.from_date) query.append("from_date", params.from_date);
  if (params?.to_date) query.append("to_date", params.to_date);
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.offset) query.append("offset", String(params.offset));

  if (params?.location_id) query.append("location_id", String(params.location_id));
  if (params?.item_id) query.append("item_id", String(params.item_id));

  if (params?.group_by) query.append("group_by", params.group_by);

  const queryString = query.toString();
  const url = queryString ? `/reports/sales?${queryString}` : `/reports/sales`;

  return apiClient<SalesReportResponse>(url);
}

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

// =============================
// 💰 FINANCIAL REPORT
// =============================
export async function getFinancialReportApi(
  params?: FetchFinancialReportParams
): Promise<FinancialReportResponse> {
  const query = new URLSearchParams();

  if (params?.from_date) query.append("from_date", params.from_date);
  if (params?.to_date) query.append("to_date", params.to_date);

  if (params?.type) query.append("type", params.type);

  const queryString = query.toString();
  const url = queryString
    ? `/reports/financial?${queryString}`
    : `/reports/financial`;

  return apiClient<FinancialReportResponse>(url);
}