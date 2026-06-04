import { useEffect, useState } from "react";
import { getBatchedItemsApi } from "@/api/stock_batches/stock_batches";
import type {
  BatchedItem,
  BatchedItemsListResponse,
  FetchBatchedItemsParams,
} from "./types";

export function useBatchedItems(initialParams?: FetchBatchedItemsParams) {
  const [data, setData] = useState<BatchedItem[]>([]);
  const [count, setCount] = useState(0);
  const [params, setParams] = useState<FetchBatchedItemsParams>(
    initialParams ?? {}
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBatchedItems = async (
    overrideParams?: FetchBatchedItemsParams
  ): Promise<BatchedItemsListResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const finalParams = overrideParams ?? params;
      const response = await getBatchedItemsApi(finalParams);

      setData(response.data);
      setCount(response.count);

      return response;
    } catch (err: any) {
      const message = err?.message || "Failed to fetch batched items";
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBatchedItems();
  }, [params]);

  return {
    data,
    count,
    params,
    setParams,
    loading,
    error,
    refetch: fetchBatchedItems,
  };
}