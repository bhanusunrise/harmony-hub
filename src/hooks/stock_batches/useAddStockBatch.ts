import { useState } from "react";
import { addStockBatchApi } from "@/api/stock_batches/stock_batches";
import { AddStockBatchRequest, StockBatch } from "./types";

export function useAddStockBatch() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addStockBatch = async (
    payload: AddStockBatchRequest
  ): Promise<StockBatch | null> => {
    try {
      setLoading(true);
      const res = await addStockBatchApi(payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to add stock batch");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    addStockBatch,
    loading,
    error,
  };
}