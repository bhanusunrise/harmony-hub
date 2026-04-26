import { useEffect, useState } from "react";
import { getLocationsApi } from "@/api/locations/locations";
import {
  Location,
  FetchLocationsParams,
  FetchLocationsResponse,
} from "./types";

/**
 * Description: Hook for managing locations with search, sorting, and pagination.
 * Notes:
 * - Uses internal params state for full control.
 * - Automatically fetches data when params change.
 * - Provides refetch for manual updates after mutations.
 */
export function useLocations(initialParams?: FetchLocationsParams) {
  const [params, setParams] = useState<FetchLocationsParams>({
    limit: 10,
    offset: 0,
    order_by: "id",
    order_dir: "desc",
    ...initialParams,
  });

  const [data, setData] = useState<Location[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Description: Fetch locations based on current params.
   */
  const fetchLocations = async () => {
    try {
      setLoading(true);
      setError(null);

      const res: FetchLocationsResponse = await getLocationsApi(params);

      setData(res.data || []);
      setCount(res.count || 0);
    } catch (err: any) {
      setError(err.message || "Failed to fetch locations");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Description: Trigger fetch when params change.
   */
  useEffect(() => {
    fetchLocations();
  }, [params]);

  return {
    data,
    count,
    loading,
    error,
    params,
    setParams,
    refetch: fetchLocations,
  };
}