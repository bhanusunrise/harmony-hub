import { useEffect, useState, useCallback } from "react";
import { getReturnsApi } from "@/api/returns/returns";
import {
  Return,
  FetchReturnsResponse,
  FetchReturnsParams,
} from "./types";

export function useReturns() {
  // Stores fetched return records
  const [data, setData] = useState<Return[]>([]);

  // Stores total count for pagination
  const [count, setCount] = useState(0);

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Query parameters for search, sorting, and pagination
  const [params, setParams] = useState<FetchReturnsParams>({
    limit: 10,
    offset: 0,
    order_by: "created_at",
    order_dir: "desc",
  });

  // Fetch returns based on current query parameters
  const fetchReturns = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const res: FetchReturnsResponse = await getReturnsApi(params);

      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch returns");
    } finally {
      setLoading(false);
    }
  }, [params]);

  // Add a newly created return to local state
  const addReturnLocal = (newReturn: Return) => {
    setData((prev) => [newReturn, ...prev]);
    setCount((prev) => prev + 1);
  };

  // Remove a return from local state
  const deleteReturnLocal = (id: number) => {
    setData((prev) => prev.filter((r) => r.id !== id));
    setCount((prev) => Math.max(prev - 1, 0));
  };

  // Refetch data when query parameters change
  useEffect(() => {
    fetchReturns();
  }, [fetchReturns]);

  return {
    data,
    count,
    loading,
    error,
    params,
    setParams,
    refetch: fetchReturns,
    addReturnLocal,
    deleteReturnLocal,
  };
}