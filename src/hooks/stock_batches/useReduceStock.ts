import { useState } from "react";
import { reduceStockApi } from "@/api/stock_batches/stock_batches";
import {
  ReduceStockRequest,
  ReduceStockResponse,
} from "./types";

export function useReduceStock() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reduceStock = async (
    payload: ReduceStockRequest
  ): Promise<ReduceStockResponse | null> => {
    try {
      setLoading(true);
      const res = await reduceStockApi(payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to reduce stock");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    reduceStock,
    loading,
    error,
  };
}