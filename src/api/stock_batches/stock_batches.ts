import { apiClient } from "../client";
import {
  StockBatch,
  AddStockBatchRequest,
  SellStockRequest,
  SellStockResponse,
  FetchStockBatchesParams,
  ReduceStockRequest,
  ReduceStockResponse,
  GroupedStock,
  FetchGroupedStockParams,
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

// 🔹 NEW: REDUCE STOCK (FIFO WITHOUT SALES)
export async function reduceStockApi(
  data: ReduceStockRequest
): Promise<ReduceStockResponse> {
  return apiClient<ReduceStockResponse>("/stock-batches/reduce", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// 🔹 FETCH ALL AVAILABLE BATCHES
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

// 🔹 NEW: GET GROUPED STOCK BY SELLING PRICE
export async function getGroupedStockApi(
  params: FetchGroupedStockParams
): Promise<GroupedStock[]> {
  const query = new URLSearchParams();

  query.append("item_id", String(params.item_id));

  if (params.location_id) {
    query.append("location_id", String(params.location_id));
  }

  return apiClient<GroupedStock[]>(
    `/stock-batches/grouped?${query.toString()}`
  );
}