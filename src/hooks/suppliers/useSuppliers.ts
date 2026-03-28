import { useEffect, useState } from "react";
import { getSuppliersApi } from "@/api/suppliers/suppliers";
import {
  Supplier,
  FetchSuppliersParams,
  FetchSuppliersResponse,
} from "./types";

export function useSuppliers(params?: FetchSuppliersParams) {
  const [data, setData] = useState<Supplier[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      const res: FetchSuppliersResponse = await getSuppliersApi(params);
      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch suppliers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, [JSON.stringify(params)]);

  return { data, count, loading, error, refetch: fetchSuppliers };
}