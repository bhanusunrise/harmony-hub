import { useEffect, useState } from "react";
import { getUnitsApi } from "@/api/units/units";
import {
  Unit,
  FetchUnitsParams,
  FetchUnitsResponse,
} from "./types";

export function useUnits(params?: FetchUnitsParams) {
  const [data, setData] = useState<Unit[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUnits = async () => {
    try {
      setLoading(true);
      const res: FetchUnitsResponse = await getUnitsApi(params);
      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch units");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUnits();
  }, [JSON.stringify(params)]); // 🔥 important for re-fetch

  return {
    data,
    count,
    loading,
    error,
    refetch: fetchUnits,
  };
}