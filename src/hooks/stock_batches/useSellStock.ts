import { useState } from "react";
import { sellStockApi } from "@/api/stock_batches/stock_batches";
import { SellStockRequest, SellStockResponse } from "./types";

export function useSellStock() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sellStock = async (
    payload: SellStockRequest
  ): Promise<SellStockResponse | null> => {
    try {
      setLoading(true);
      const res = await sellStockApi(payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to sell stock");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    sellStock,
    loading,
    error,
  };
}