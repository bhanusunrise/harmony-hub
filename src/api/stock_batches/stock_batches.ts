import { apiClient } from "../client";
import {
  StockBatch,
  AddStockBatchRequest,
  SellStockRequest,
  SellStockResponse,
  FetchStockBatchesParams,
} from "./_types";

// 🔹 ADD STOCK (CREATE BATCH)
export async function addStockBatchApi(
  data: AddStockBatchRequest
): Promise<StockBatch> {
  return apiClient<StockBatch>("/stock-batches/add", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// 🔹 SELL STOCK (FIFO)
export async function sellStockApi(
  data: SellStockRequest
): Promise<SellStockResponse> {
  return apiClient<SellStockResponse>("/stock-batches/sell", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getStockBatchesApi(
  params?: FetchStockBatchesParams
): Promise<StockBatch[]> {
  const query = new URLSearchParams();

  if (params?.item_id)
    query.append("item_id", String(params.item_id));

  if (params?.location_id)
    query.append("location_id", String(params.location_id));

  const queryString = query.toString();

  const url = queryString
    ? `/stock-batches?${queryString}`
    : "/stock-batches";

  return apiClient<StockBatch[]>(url);
}