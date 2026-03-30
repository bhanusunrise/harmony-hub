import { useEffect, useState } from "react";
import { getSaleByIdApi } from "@/api/billing/bills";
import { Sale } from "./types";

export function useSale(id?: number) {
  const [data, setData] = useState<Sale | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSale = async () => {
    if (!id) return;

    try {
      setLoading(true);
      const res = await getSaleByIdApi(id);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch sale");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSale();
  }, [id]);

  return {
    data,
    loading,
    error,
    refetch: fetchSale,
  };
}