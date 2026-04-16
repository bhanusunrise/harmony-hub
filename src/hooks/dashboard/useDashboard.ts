import { useEffect, useState } from "react";
import { getDashboardApi } from "@/api/dashboard/dashboard";
import {
  DashboardResponse,
  FetchDashboardParams,
} from "./types";

export function useDashboard(params?: FetchDashboardParams) {
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res: DashboardResponse = await getDashboardApi(params);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [JSON.stringify(params)]);

  return {
    data,
    loading,
    error,
    refetch: fetchDashboard,
  };
}