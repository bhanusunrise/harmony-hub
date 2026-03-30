import { useEffect, useState } from "react";
import { getGroupedStockApi } from "@/api/stock_batches/stock_batches";
import {
  GroupedStock,
  FetchGroupedStockParams,
} from "./types";

export function useGroupedStock(params: FetchGroupedStockParams) {
  const [data, setData] = useState<GroupedStock[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchGroupedStock = async () => {
    try {
      setLoading(true);
      const res = await getGroupedStockApi(params);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch grouped stock");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params?.item_id) {
      fetchGroupedStock();
    }
  }, [JSON.stringify(params)]);

  return {
    data,
    loading,
    error,
    refetch: fetchGroupedStock,
  };
}