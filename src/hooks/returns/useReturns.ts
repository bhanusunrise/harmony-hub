import { useEffect, useState } from "react";
import { getReturnsApi } from "@/api/returns/returns";
import { Return, FetchReturnsResponse } from "./types";

export function useReturns() {
  const [data, setData] = useState<Return[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReturns = async () => {
    try {
      setLoading(true);
      const res: FetchReturnsResponse = await getReturnsApi();
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch returns");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 LOCAL ADD (like create → UI update)
  const addReturnLocal = (newReturn: Return) => {
    setData((prev) => [newReturn, ...prev]);
  };

  // 🔥 LOCAL DELETE (future-safe)
  const deleteReturnLocal = (id: number) => {
    setData((prev) => prev.filter((r) => r.id !== id));
  };

  useEffect(() => {
    fetchReturns();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchReturns,
    addReturnLocal,
    deleteReturnLocal,
  };
}