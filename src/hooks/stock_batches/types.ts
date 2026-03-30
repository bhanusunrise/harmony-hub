// Reuse API types (DO NOT redefine shapes)
export type {
  StockBatch,
  AddStockBatchRequest,
  SellStockRequest,
  SellStockResponse,
  FetchStockBatchesParams,
  // ✅ NEW
  ReduceStockRequest,
  ReduceStockResponse,
  GroupedStock,
  FetchGroupedStockParams,
} from "@/api/stock_batches/_types";