import { useEffect, useState } from "react";
import { getStockBatchesApi } from "@/api/stock_batches/stock_batches";
import {
  StockBatch,
  FetchStockBatchesParams,
} from "./types";

// Fetch stock batches with search, sorting, and pagination support
export function useStockBatches(initialParams?: FetchStockBatchesParams) {
  const [params, setParams] = useState<FetchStockBatchesParams>(
    initialParams || {}
  );

  const [data, setData] = useState<StockBatch[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStockBatches = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await getStockBatchesApi(params || {});

      // Extract standardized response
      setData(res.data);
      setCount(res.count);
      console.log("Fetched stock batches:", res.data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch stock batches");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockBatches();
  }, [params]);

  return {
    data,
    count,
    loading,
    error,
    params,
    setParams,
    refetch: fetchStockBatches,
  };
}