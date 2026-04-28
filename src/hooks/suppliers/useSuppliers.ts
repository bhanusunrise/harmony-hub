import { useEffect, useState } from "react";
import { getSuppliersApi } from "@/api/suppliers/suppliers";
import {
  Supplier,
  FetchSuppliersParams,
  FetchSuppliersResponse,
} from "./types";

// Provides supplier data with internal query state for search, sorting, and pagination
export function useSuppliers(initialParams?: FetchSuppliersParams) {
  // Centralized query state used for all data fetching operations
  const [params, setParams] = useState<FetchSuppliersParams>({
    q: initialParams?.q ?? "",
    limit: initialParams?.limit ?? 10,
    offset: initialParams?.offset ?? 0,
    order_by: initialParams?.order_by ?? "id",
    order_dir: initialParams?.order_dir ?? "desc",
  });

  const [data, setData] = useState<Supplier[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch suppliers based on the current query state
  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      setError(null);

      const res: FetchSuppliersResponse = await getSuppliersApi(params);

      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch suppliers");
    } finally {
      setLoading(false);
    }
  };

  // Automatically fetch data whenever query parameters change
  useEffect(() => {
    fetchSuppliers();
  }, [params]);

  return {
    data,
    count,
    loading,
    error,
    params,
    setParams,
    refetch: fetchSuppliers,
  };
}