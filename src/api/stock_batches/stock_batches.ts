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
  FetchStockByBarcodeParams,
  StockBatchListResponse,
  FetchBatchedItemsParams,
  BatchedItemsListResponse,
} from "./_types";

// Utility to safely build query strings (preserves 0 values)
const buildQuery = (params: Record<string, any>) => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      query.append(key, String(value));
    }
  });

  return query.toString();
};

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

// 🔹 REDUCE STOCK (FIFO WITHOUT SALES)
export async function reduceStockApi(
  data: ReduceStockRequest
): Promise<ReduceStockResponse> {
  return apiClient<ReduceStockResponse>("/stock-batches/reduce", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// 🔹 FETCH ALL AVAILABLE BATCHES (UPDATED)
export async function getStockBatchesApi(
  params?: FetchStockBatchesParams
): Promise<StockBatchListResponse> {
  const queryString = params ? buildQuery(params) : "";

  const url = queryString
    ? `/stock-batches?${queryString}`
    : "/stock-batches";

  return apiClient<StockBatchListResponse>(url);
}

// 🔹 GET GROUPED STOCK BY SELLING PRICE (UNCHANGED)
export async function getGroupedStockApi(
  params: FetchGroupedStockParams
): Promise<GroupedStock[]> {
  const query = new URLSearchParams();

  query.append("item_id", String(params.item_id));

  if (params.location_id !== undefined) {
    query.append("location_id", String(params.location_id));
  }

  return apiClient<GroupedStock[]>(
    `/stock-batches/grouped?${query.toString()}`
  );
}

// 🔹 GET STOCK BY BARCODE (UPDATED)
export async function getStockByBarcodeApi(
  params: FetchStockByBarcodeParams
): Promise<StockBatchListResponse> {
  const { barcode, ...rest } = params;

  const queryString = buildQuery(rest);

  const url = queryString
    ? `/stock-batches/barcode/${barcode}?${queryString}`
    : `/stock-batches/barcode/${barcode}`;

  return apiClient<StockBatchListResponse>(url);
}

export async function getBatchedItemsApi(
  params?: FetchBatchedItemsParams
): Promise<BatchedItemsListResponse> {
  const queryString = params ? buildQuery(params) : "";

  const url = queryString
    ? `/stock-batches/batched-items?${queryString}`
    : "/stock-batches/batched-items";

  return apiClient<BatchedItemsListResponse>(url);
}