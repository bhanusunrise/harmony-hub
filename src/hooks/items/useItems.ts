import { useEffect, useState } from "react";
import { getItemsApi } from "@/api/items/items";
import {
  Item,
  FetchItemsParams,
  FetchItemsResponse,
} from "./types";

/**
 * Description: Hook to manage items with search, sorting, and pagination.
 * Notes:
 * - Maintains internal query state for stability.
 * - Avoids JSON.stringify dependency issues.
 * - Supports controlled updates via setParams.
 */
export function useItems(initialParams?: FetchItemsParams) {
  /**
   * Description: Internal query state.
   * Notes: Defaults ensure backward compatibility.
   */
  const [params, setParams] = useState<FetchItemsParams>({
    q: "",
    barcode: undefined,
    limit: 10,
    offset: 0,
    order_by: "id",
    order_dir: "desc",
    ...initialParams,
  });

  const [data, setData] = useState<Item[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Description: Fetch items based on current query parameters.
   */
  const fetchItems = async (overrideParams?: FetchItemsParams) => {
    try {
      setLoading(true);

      const finalParams = overrideParams ?? params;

      const res: FetchItemsResponse = await getItemsApi(finalParams);

      setData(res.data);
      setCount(res.count);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Failed to fetch items");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Description: Trigger fetch when query params change.
   */
  useEffect(() => {
    fetchItems();
  }, [params]);

  return {
    data,
    count,
    loading,
    error,

    // Core control
    params,
    setParams,

    // Optional manual trigger
    refetch: fetchItems,
  };
}