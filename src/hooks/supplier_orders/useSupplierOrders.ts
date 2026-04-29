import { useEffect, useState } from "react";
import { getSupplierOrdersApi } from "@/api/supplier_orders/supplier_orders";
import {
  SupplierOrder,
  FetchSupplierOrdersParams,
  FetchSupplierOrdersResponse,
} from "./types";

/**
 * Custom hook to manage supplier orders with support for
 * search, sorting, and pagination.
 */
export function useSupplierOrders(
  initialParams?: FetchSupplierOrdersParams
) {
  /**
   * Internal query state.
   * This replaces unstable dependency patterns such as JSON.stringify.
   */
  const [params, setParams] = useState<FetchSupplierOrdersParams>({
    limit: 10,
    offset: 0,
    order_by: "created_at",
    order_dir: "desc",
    ...initialParams,
  });

  const [data, setData] = useState<SupplierOrder[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch supplier orders from the API.
   * This method respects current query parameters.
   */
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);

      const res: FetchSupplierOrdersResponse =
        await getSupplierOrdersApi(params);

      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch supplier orders");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Automatically refetch data whenever query parameters change.
   */
  useEffect(() => {
    fetchOrders();
  }, [params]);

  /**
   * Update query parameters safely.
   * This merges new values with existing state.
   */
  const updateParams = (newParams: Partial<FetchSupplierOrdersParams>) => {
    setParams((prev) => ({
      ...prev,
      ...newParams,
    }));
  };

  /**
   * Reset pagination offset when performing a search.
   */
  const setSearch = (q: string) => {
    updateParams({
      q,
      offset: 0,
    });
  };

  /**
   * Update sorting configuration.
   */
  const setSorting = (order_by: string) => {
    setParams((prev) => ({
      ...prev,
      order_by,
      order_dir: prev.order_dir === "asc" ? "desc" : "asc",
    }));
  };

  /**
   * Update pagination offset.
   */
  const setPage = (offset: number) => {
    updateParams({ offset });
  };

  return {
    data,
    count,
    loading,
    error,

    /**
     * Expose current query state.
     */
    params,

    /**
     * Controlled parameter updates.
     */
    setParams: updateParams,
    setSearch,
    setSorting,
    setPage,

    /**
     * Manual refetch if needed.
     */
    refetch: fetchOrders,
  };
}