import { useEffect, useState } from "react";
import { getInventoryApi } from "@/api/inventory/inventory";

export function useInventory() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchInventory = async () => {
    try {
      setLoading(true);

      const res = await getInventoryApi();

      setData(res ?? []);
    } catch (err: any) {
      setError(err.message || "Failed to fetch inventory");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchInventory,
  };
}