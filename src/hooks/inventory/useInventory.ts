import { useEffect, useState } from "react";
import { getInventoryApi } from "@/api/inventory/inventory";
import type {
  Inventory,
  GetInventoryParams,
} from "@/api/inventory/_types";

/**
 * Hook for managing inventory data with search, sorting, and pagination support.
 * Automatically refetches data when query parameters change.
 */
export function useInventory() {
  /**
   * Stores inventory records returned from the backend.
   */
  const [data, setData] = useState<Inventory[]>([]);

  /**
   * Stores total record count for pagination.
   */
  const [count, setCount] = useState(0);

  /**
   * Indicates whether a request is currently in progress.
   */
  const [loading, setLoading] = useState(false);

  /**
   * Stores any error message returned during fetching.
   */
  const [error, setError] = useState<string | null>(null);

  /**
   * Stores query parameters for search, sorting, and pagination.
   * Default values ensure backward-compatible behavior.
   */
  const [params, setParams] = useState<GetInventoryParams>({
    limit: 10,
    offset: 0,
    order_by: "id",
    order_dir: "asc",
  });

  /**
   * Fetch inventory data based on current query parameters.
   */
  const fetchInventory = async (currentParams: GetInventoryParams) => {
    try {
      setLoading(true);
      setError(null);

      const res = await getInventoryApi(currentParams);

      setData(res.data ?? []);
      setCount(res.count ?? 0);
    } catch (err: any) {
      setError(err.message || "Failed to fetch inventory");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Automatically refetch data whenever query parameters change.
   */
  useEffect(() => {
    fetchInventory(params);
  }, [params]);

  /**
   * Update query parameters while preserving existing values.
   * Useful for search, sorting, and pagination updates.
   */
  const updateParams = (newParams: Partial<GetInventoryParams>) => {
    setParams((prev) => ({
      ...prev,
      ...newParams,
    }));
  };

  /**
   * Reset pagination offset when performing a new search.
   */
  const setSearch = (q: string) => {
    setParams((prev) => ({
      ...prev,
      q,
      offset: 0,
    }));
  };

  return {
    data,
    count,
    loading,
    error,

    /**
     * Expose current query parameters and updater.
     */
    params,
    setParams: updateParams,

    /**
     * Dedicated helper for search interactions.
     */
    setSearch,
  };
}