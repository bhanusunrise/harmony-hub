import { useEffect, useState } from "react";
import { getLocationsApi } from "@/api/locations/locations";
import {
  Location,
  FetchLocationsParams,
  FetchLocationsResponse,
} from "./types";

export function useLocations(params?: FetchLocationsParams) {
  const [data, setData] = useState<Location[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLocations = async () => {
    try {
      setLoading(true);
      const res: any = await getLocationsApi(params);

setData(res?.data ?? res ?? []); // ✅ handles both cases
setCount(res?.count ?? res?.length ?? 0);
    } catch (err: any) {
      setError(err.message || "Failed to fetch locations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocations();
  }, [JSON.stringify(params)]);

  return {
    data,
    count,
    loading,
    error,
    refetch: fetchLocations,
  };
}