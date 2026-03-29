import { useEffect, useState } from "react";
import { getStockBatchesApi } from "@/api/stock_batches/stock_batches";
import {
  StockBatch,
  FetchStockBatchesParams,
} from "./types";

export function useStockBatches(params?: FetchStockBatchesParams) {
  const [data, setData] = useState<StockBatch[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStockBatches = async () => {
    try {
      setLoading(true);

      // 🔥 FIX: allow empty fetch
      const res = params
        ? await getStockBatchesApi(params)
        : await getStockBatchesApi({} as any);

      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch stock batches");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockBatches();
  }, [JSON.stringify(params)]);

  return {
    data,
    loading,
    error,
    refetch: fetchStockBatches,
  };
}