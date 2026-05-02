// Reuse API types (DO NOT redefine shapes)
export type {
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

  // 🔹 NEW: list response type
  StockBatchListResponse,
} from "@/api/stock_batches/_types";