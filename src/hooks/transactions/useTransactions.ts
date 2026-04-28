import { useEffect, useState } from "react";
import { getTransactionsApi } from "@/api/transactions/transactions";
import {
  Transaction,
  FetchTransactionsParams,
  FetchTransactionsResponse,
} from "./types";

/**
 * Hook for managing transaction data with support for:
 * - Search
 * - Filtering
 * - Sorting
 * - Pagination
 *
 * Uses internal state for query parameters to ensure stable updates
 * and avoid unnecessary re-renders.
 */
export function useTransactions(initialParams?: FetchTransactionsParams) {
  /**
   * Internal query state.
   * Defaults are applied to preserve existing behavior.
   */
  const [params, setParams] = useState<FetchTransactionsParams>({
    q: "",
    limit: 10,
    offset: 0,
    order_by: "created_at",
    order_dir: "desc",
    ...initialParams,
  });

  /**
   * Data state.
   */
  const [data, setData] = useState<Transaction[]>([]);
  const [count, setCount] = useState<number>(0);

  /**
   * UI state.
   */
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch transactions based on current query parameters.
   */
  const fetchTransactions = async (overrideParams?: FetchTransactionsParams) => {
    try {
      setLoading(true);
      setError(null);

      const finalParams = overrideParams ?? params;

      const res: FetchTransactionsResponse =
        await getTransactionsApi(finalParams);

      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err?.message || "Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Automatically fetch data when query parameters change.
   * This replaces unstable JSON.stringify dependency pattern.
   */
  useEffect(() => {
    fetchTransactions();
  }, [params]);

  /**
   * Helper function to update query parameters safely.
   * Accepts partial updates and merges with existing state.
   */
  const updateParams = (updates: Partial<FetchTransactionsParams>) => {
    setParams((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  return {
    data,
    count,
    loading,
    error,

    /**
     * Current query parameters.
     */
    params,

    /**
     * Update query parameters (search, sort, pagination).
     */
    setParams: updateParams,

    /**
     * Manual refetch if needed.
     */
    refetch: fetchTransactions,
  };
}