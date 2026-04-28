import { useEffect, useState, useCallback } from "react";
import { getUnitsApi } from "@/api/units/units";
import {
  Unit,
  FetchUnitsParams,
  FetchUnitsResponse,
} from "./types";

/**
 * Manages units data with support for search, sorting, and pagination.
 * Uses internal query state to ensure stable and predictable updates.
 */
export function useUnits(initialParams?: FetchUnitsParams) {
  const [params, setParams] = useState<FetchUnitsParams>({
    q: initialParams?.q ?? "",
    limit: initialParams?.limit ?? 10,
    offset: initialParams?.offset ?? 0,
    order_by: initialParams?.order_by ?? "id",
    order_dir: initialParams?.order_dir ?? "desc",
  });

  const [data, setData] = useState<Unit[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetches units from the API using current query params.
   */
  const fetchUnits = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const res: FetchUnitsResponse = await getUnitsApi(params);

      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch units");
    } finally {
      setLoading(false);
    }
  }, [params]);

  /**
   * Triggers fetch whenever query params change.
   */
  useEffect(() => {
    fetchUnits();
  }, [fetchUnits]);

  return {
    data,
    count,
    loading,
    error,
    params,
    setParams,
    refetch: fetchUnits,
  };
}