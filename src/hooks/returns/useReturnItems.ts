import { useEffect, useState } from "react";
import { getReturnItemsApi } from "@/api/returns/returns";
import { ReturnItem, FetchReturnItemsResponse } from "./types";

export function useReturnItems(returnId?: number) {
  const [data, setData] = useState<ReturnItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReturnItems = async () => {
    if (!returnId) {
      setData([]); // 🔥 reset when no id
      return;
    }

    try {
      setLoading(true);
      const res: FetchReturnItemsResponse =
        await getReturnItemsApi(returnId);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch return items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReturnItems();
  }, [returnId]);

  return {
    data,
    loading,
    error,
    refetch: fetchReturnItems,
  };
}