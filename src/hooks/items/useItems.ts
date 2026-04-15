import { useEffect, useState } from "react";
import { getItemsApi } from "@/api/items/items";
import {
  Item,
  FetchItemsParams,
  FetchItemsResponse,
} from "./types";

export function useItems(params?: FetchItemsParams) {
  const [data, setData] = useState<Item[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res: FetchItemsResponse = await getItemsApi(params);
      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [JSON.stringify(params)]); // supports barcode now too

  return {
    data,
    count,
    loading,
    error,
    refetch: fetchItems,
  };
}