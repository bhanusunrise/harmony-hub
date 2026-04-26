import { useEffect, useState, useCallback } from "react";
import { getSalesApi } from "@/api/billing/bills";
import { Sale, FetchSalesResponse } from "./types";

/**
 * Represents query parameters used for fetching sales.
 */
interface SalesQueryParams {
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: string;
  order_dir?: "asc" | "desc";
}

/**
 * Custom hook for managing sales data with support for
 * search, sorting, and pagination.
 */
export function useSales(initialParams?: SalesQueryParams) {
  const [data, setData] = useState<Sale[]>([]);
  const [count, setCount] = useState(0);

  const [params, setParams] = useState<SalesQueryParams>({
    limit: 10,
    offset: 0,
    order_by: "created_at",
    order_dir: "desc",
    ...initialParams,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch sales from the API using current query parameters.
   */
  const fetchSales = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const res: FetchSalesResponse = await getSalesApi(params);

      setData(res.data);
      setCount(res.count ?? res.data.length);
    } catch (err: any) {
      setError(err.message || "Failed to fetch sales");
    } finally {
      setLoading(false);
    }
  }, [params]);

  /**
   * Automatically fetch data when query parameters change.
   */
  useEffect(() => {
    fetchSales();
  }, [fetchSales]);

  /**
   * Update query parameters while preserving existing values.
   * This triggers a refetch automatically.
   */
  const updateParams = (newParams: Partial<SalesQueryParams>) => {
    setParams((prev) => ({
      ...prev,
      ...newParams,
    }));
  };

  return {
    data,
    count,
    loading,
    error,

    params,
    setParams: updateParams,

    refetch: fetchSales,
  };
}