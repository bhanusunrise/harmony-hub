import { useEffect, useState } from "react";
import { getSalesApi } from "@/api/billing/bills";
import { Sale } from "./types";

export function useSales() {
  const [data, setData] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSales = async () => {
    try {
      setLoading(true);
      const res = await getSalesApi();
      setData(res.data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch sales");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchSales,
  };
}