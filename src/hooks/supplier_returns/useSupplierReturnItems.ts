import { useEffect, useState } from "react";
import { getSupplierReturnItemsApi } from "@/api/supplier_returns/supplier_returns";
import {
  SupplierReturnItem,
  FetchSupplierReturnItemsResponse,
} from "./types";

export function useSupplierReturnItems(returnId: number | null) {
  const [data, setData] = useState<SupplierReturnItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = async () => {
    if (!returnId) return;

    try {
      setLoading(true);
      const res: FetchSupplierReturnItemsResponse =
        await getSupplierReturnItemsApi(returnId);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch return items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [returnId]);

  return {
    data,
    loading,
    error,
    refetch: fetchItems,
  };
}