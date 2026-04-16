import { useEffect, useState } from "react";
import { getSalesReportApi } from "@/api/reports/reports";
import {
  SalesReportResponse,
  FetchSalesReportParams,
} from "./types";

export function useSalesReport(params?: FetchSalesReportParams) {
  const [data, setData] = useState<SalesReportResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSalesReport = async () => {
    try {
      setLoading(true);
      const res: SalesReportResponse = await getSalesReportApi(params);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch sales report");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalesReport();
  }, [JSON.stringify(params)]);

  return {
    data,
    loading,
    error,
    refetch: fetchSalesReport,
  };
}