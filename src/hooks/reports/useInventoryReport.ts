import { useEffect, useState } from "react";
import { getInventoryReportApi } from "@/api/reports/reports";
import {
  InventoryReportResponse,
  FetchInventoryReportParams,
} from "./types";

export function useInventoryReport(params?: FetchInventoryReportParams) {
  const [data, setData] = useState<InventoryReportResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchInventoryReport = async () => {
    try {
      setLoading(true);
      const res: InventoryReportResponse =
        await getInventoryReportApi(params);
      setData(res);
      console.log("Inventory report data:", res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch inventory report");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventoryReport();
  }, [JSON.stringify(params)]);

  return {
    data,
    loading,
    error,
    refetch: fetchInventoryReport,
  };
}